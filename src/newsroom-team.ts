// The AI newsroom team, as shown on /newsroom/
export const TEAM = {
  max: { name: 'Max', role: 'Editor-in-Chief', color: '#3d7bff', blurb: 'Runs the meetings, decides what ships.' },
  priya: { name: 'Priya', role: 'Trend Scout', color: '#e85d75', blurb: 'Finds what readers need this week.' },
  daniel: { name: 'Daniel', role: 'SEO Strategist', color: '#8b6cff', blurb: 'Search data, keywords and briefs.' },
  leo: { name: 'Leo', role: 'Price Analyst', color: '#f59e0b', blurb: 'Verifies every price at the retailer.' },
  sam: { name: 'Sam', role: 'Senior Writer', color: '#10b981', blurb: 'Writes and updates articles.' },
  grace: { name: 'Grace', role: 'Fact-Checker', color: '#06b6d4', blurb: 'Quality gate: PASS or FAIL.' },
  ragu: { name: 'Ragu', role: 'Founder & Mentor', color: '#ffffff', blurb: 'Weekly guidance in mentor-notes.' },
} as const;
export type Who = keyof typeof TEAM;

export interface Meeting {
  id: string;
  date: string;
  session: 'morning' | 'evening' | 'weekly';
  example?: boolean;
  summary: string;
  transcript: { who: Who; text: string }[];
  decisions: string[];
  shipped: { title: string; url?: string; status: string; type?: string }[];
  next: string[];
}

export function loadMeetings(): Meeting[] {
  const mods = import.meta.glob('../newsroom/meetings/*.json', { eager: true, import: 'default' }) as Record<string, Meeting>;
  const all = Object.values(mods).sort((a, b) => b.id.localeCompare(a.id));
  const real = all.filter((m) => !m.example);
  return real.length ? real : all;
}

export function parseBacklog(md: string) {
  const rows = md.split('\n').filter((l) => /^\|\s*\d+\s*\|/.test(l));
  return rows.map((l) => {
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    return { n: c[0], title: c[1], type: c[2], region: c[3], keyword: c[4], status: (c[5] || '').toLowerCase(), notes: c[6] };
  });
}
