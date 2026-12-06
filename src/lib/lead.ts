import type { Person } from './content';

// The first lead in a subteam carries the label beside their photo; "Leads" when
// the subteam has more than one, since the red outline marks the others.
export function leadTag(members: Person[], person: Person): string | undefined {
  const leads = members.filter((m) => m.lead);
  if (leads[0] !== person) return undefined;
  return leads.length > 1 ? 'Leads' : 'Lead';
}
