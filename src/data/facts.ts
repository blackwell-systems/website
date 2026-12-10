// CANONICAL PUBLIC NUMBERS — single source of truth for the site.
// Mirror of blog/data/facts.toml and blackwell-praxis/published/facts.md.
// Run ../blog/scripts/check-facts.sh to detect drift across every surface.
export const facts = {
  downloads: '150K+',
  totalDownloads: '1.5M+',
  ossProjects: '20+',
  prsMerged: '50+',
  papers: '11',
  gcfImplementations: '7',
  gcfEvals: '2,500+',
  secretManagerDls: '490K+',
  mcpAssertDls: '55,000+',
  adopterRepos: '130+',
  // Forks created since GCF was vendored into OmniRoute (13,798) plus standalone copies (56) plus direct adopters (138); see blackwell-systems/docs/OMNIROUTE.md
  reposCarryingCode: '13,900+',
  adopterOrgs: '70+',
  gcfDls: '700K+',
  gcfOutsideProjects: '28',
  agentLspTools: '66',
} as const;
