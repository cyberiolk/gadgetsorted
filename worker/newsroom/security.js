// Login & security page: change password, turn Google Authenticator 2FA on/off, backup codes, signed-in devices.
import { json, readJson, hashPassword } from '../../lib/newsroom-server.js';
import { db } from './store.js';
import { getSecurity, saveSecurity, twoFactorBypassed, passwordOk, checkSecondFactor, currentSessionId } from './auth.js';
import { kvGet, kvSet } from './store.js';
import { newSecret, otpauthUrl, verifyTotp, newBackupCodes, hashBackup } from './totp.js';

const ISSUER = 'GadgetSorted';

export async function getSecurityInfo(request, env) {
  const s = await getSecurity(env);
  const cur = await currentSessionId(request);
  const { results } = await (await db(env)).prepare('SELECT id, created, last_seen, ip, ua, two_factor FROM sessions WHERE expires>? ORDER BY last_seen DESC').bind(Date.now()).all();
  return json({
    twoFactor: s.enabled, enabledAt: s.enabledAt || null, backupLeft: s.backup.length, bypass: twoFactorBypassed(env),
    passwordSet: !!(await kvGet(env, 'password', null)), passwordChangedAt: (await kvGet(env, 'passwordChangedAt', null)),
    sessions: results.map((r) => ({ ...r, id: r.id.slice(0, 16), current: r.id === cur })),
  });
}

function strongEnough(pw) {
  if (pw.length < 10) return 'Use at least 10 characters.';
  if (pw.length > 200) return 'That password is too long.';
  if (/^(.)\1+$/.test(pw) || /^(password|gadgetsorted|qwerty|1234)/i.test(pw)) return 'That password is too easy to guess.';
  return '';
}

export async function postSecurity(request, env) {
  const b = await readJson(request);
  if (!b) return json({ error: 'Bad request' }, 400);
  const s = await getSecurity(env);
  const d = await db(env);
  const cur = await currentSessionId(request);
  const need2fa = async () => !s.enabled || !!(await checkSecondFactor(env, b.code, s));

  switch (b.action) {
    case 'password': {
      if (!(await passwordOk(env, b.current))) return json({ error: 'Your current password is wrong.' }, 400);
      if (!(await need2fa())) return json({ error: 'Enter a valid code from Google Authenticator.' }, 400);
      const next = String(b.next || '');
      const weak = strongEnough(next);
      if (weak) return json({ error: weak }, 400);
      await kvSet(env, 'password', await hashPassword(next));
      await kvSet(env, 'passwordChangedAt', Date.now());
      await d.prepare('DELETE FROM sessions WHERE id<>?').bind(cur).run();
      return json({ ok: true, message: 'Password changed. Other devices have been signed out.' });
    }
    case '2fa-start': {
      if (s.enabled) return json({ error: '2FA is already on.' }, 400);
      const secret = newSecret();
      const codes = newBackupCodes();
      await saveSecurity(env, { ...s, pending: { secret, codes, at: Date.now() } });
      return json({ secret, url: otpauthUrl(secret, 'admin', ISSUER), codes });
    }
    case '2fa-confirm': {
      const p = s.pending;
      if (!p || Date.now() - p.at > 30 * 60000) return json({ error: 'Setup expired. Start again.' }, 400);
      const step = await verifyTotp(p.secret, b.code);
      if (!step) return json({ error: 'That code didn\'t match. Make sure you scanned the new QR code, then try the newest code.' }, 400);
      await saveSecurity(env, { enabled: true, secret: p.secret, lastStep: step, backup: await Promise.all(p.codes.map(hashBackup)), enabledAt: Date.now() });
      await d.prepare('UPDATE sessions SET two_factor=1 WHERE id=?').bind(cur).run();
      await d.prepare('DELETE FROM sessions WHERE id<>?').bind(cur).run();
      return json({ ok: true, message: '2FA is on. Other devices have been signed out and need the code next time.' });
    }
    case '2fa-cancel': {
      const { pending, ...rest } = s;
      await saveSecurity(env, rest);
      return json({ ok: true });
    }
    case '2fa-disable': {
      if (!(await passwordOk(env, b.password))) return json({ error: 'Wrong password.' }, 400);
      if (!(await checkSecondFactor(env, b.code, s))) return json({ error: 'Enter a valid authenticator or backup code.' }, 400);
      await saveSecurity(env, { enabled: false, secret: '', lastStep: 0, backup: [] });
      return json({ ok: true, message: '2FA is off.' });
    }
    case 'backup-new': {
      if (!s.enabled) return json({ error: '2FA is off.' }, 400);
      if (!(await checkSecondFactor(env, b.code, s))) return json({ error: 'Enter a valid authenticator code.' }, 400);
      const fresh = await getSecurity(env); // checkSecondFactor saved lastStep
      const codes = newBackupCodes();
      await saveSecurity(env, { ...fresh, backup: await Promise.all(codes.map(hashBackup)) });
      return json({ ok: true, codes });
    }
    case 'signout-others':
      await d.prepare('DELETE FROM sessions WHERE id<>?').bind(cur).run();
      return json({ ok: true });
    case 'signout': {
      const prefix = String(b.id || '');
      if (!/^[a-f0-9]{16}$/.test(prefix)) return json({ error: 'Bad id' }, 400);
      await d.prepare('DELETE FROM sessions WHERE substr(id,1,16)=? AND id<>?').bind(prefix, cur).run();
      return json({ ok: true });
    }
    default:
      return json({ error: 'Unknown action' }, 400);
  }
}
