// ads.txt for AdSense. Generated from the publisher ID in Admin → Ads (or the manual override there).
import { SITE } from '../site.config';

export function GET() {
  const pub = SITE.adsense.client?.replace(/^ca-/, '');
  const body = SITE.adsTxt?.trim() || (pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0` : '# AdSense not set up yet');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
