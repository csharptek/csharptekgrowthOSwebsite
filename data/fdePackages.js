// Forward-deployed engineer packages (FDE line) and dedicated developer packages (separate page).
// Keys match the TekGrowth offers (fde_sprint, fde_embedded, fde_pod, dedicated_dev, dev_team).
export const fdePackages = [
  {
    key: 'fde_sprint',
    id: 'fde-sprint',
    name: 'FDE Sprint',
    who: 'For one AI use case or customer deployment that has to go live.',
    summary: 'A senior forward-deployed engineer takes one use case from discovery to production inside your environment, or your customer’s, then hands it over.',
    includes: ['One senior FDE (Azure, .NET, AI integrations)', 'Discovery, build, go-live and handover', 'Works in your tools and your customer’s environment', 'Fixed 4–6 week scope'],
    icon: 'spark'
  },
  {
    key: 'fde_embedded',
    id: 'forward-deployed-engineer',
    name: 'Embedded FDE',
    who: 'For product companies with customer deployments waiting on an open FDE role.',
    summary: 'A senior engineer joins your customer deployments, integrations and go-lives. Covers the role while you hire, or stays on as extra capacity.',
    includes: ['One senior FDE in your team and on customer calls', 'Customer environment setup, integrations and go-lives', 'Runbooks and handover notes as they go', 'Monthly, 3-month minimum, then 30-day notice'],
    icon: 'layers'
  },
  {
    key: 'fde_pod',
    id: 'fde-pod',
    name: 'FDE Pod',
    who: 'For teams running several customer rollouts at the same time.',
    summary: 'A forward-deployed engineer plus an integration engineer, so customer-facing work and the integration build move in parallel.',
    includes: ['Forward-deployed engineer + integration engineer', 'Parallel customer rollouts', 'Shared deployment checklists and runbooks', 'Monthly, 3-month minimum, then scale with notice'],
    icon: 'grid'
  }
];

export const devPackages = [
  {
    key: 'dedicated_dev',
    id: 'dedicated-developer',
    name: 'Dedicated Developer',
    who: 'For a React, .NET or full-stack role you need filled now, not in three months.',
    summary: 'A developer who joins your sprint within days, works in your repo and tools, and ships from the first week. Alongside your hire or instead of it.',
    includes: ['React, .NET, Node.js or full-stack', 'Starts within days, no hiring wait', 'Your sprint, your repo, your code review', 'Monthly, 30-day notice'],
    icon: 'flow'
  },
  {
    key: 'dev_team',
    id: 'dev-team',
    name: 'Dedicated Dev Team',
    who: 'For a roadmap that needs a small team, not one person.',
    summary: 'Two to four developers plus a tech lead on one roadmap, ready to start quickly, with weekly delivery reporting you can share with leadership.',
    includes: ['2–4 developers + tech lead', 'Quick start, sprint planning, QA and release support', 'Weekly progress report', 'Monthly, team size adjusts with notice'],
    icon: 'grid'
  }
];
