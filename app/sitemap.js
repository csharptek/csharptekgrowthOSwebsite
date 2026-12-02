import { solutions } from '../data/site';
import { caseStudyDetails } from '../data/caseStudies';
import { getPublishedPosts } from '../lib/blog';

export const dynamic = 'force-dynamic';
const siteUrl = 'https://www.csharptek.com';
const staticPaths = [
  '/', '/solutions', '/case-studies', '/industries', '/industries/technology-saas',
  '/about', '/leadership', '/careers', '/contact', '/blog', '/privacy-policy', '/services/marketplace', '/azure-app-modernization-services', '/capabilities', '/products', '/software-company-ranchi', '/resources/microsoft-365-ai-security-checklist', '/forward-deployed-engineers', '/dedicated-developers', '/book-a-call',
  '/ai-data-risk-check', '/industries/financial-services', '/industries/software-companies', '/industries/manufacturing', '/resources/ai-acceptable-use-policy-template', '/resources/shadow-ai-risk-assessment'
];

// Last real content change per path. Update the date when a page's content changes.
const pageUpdated = {
  '/software-company-ranchi': '2026-11-14',
  '/solutions': '2026-11-20',
  '/solutions/microsoft-365-copilot-readiness': '2026-11-20',
  '/solutions/ai-agent-development': '2026-11-18',
  '/solutions/agency-development-partner': '2026-11-20',
  '/solutions/ai-production-engineering': '2026-11-20',
  '/forward-deployed-engineers': '2026-11-22',
  '/dedicated-developers': '2026-11-22',
  '/book-a-call': '2026-11-20',
  '/solutions/microsoft-365-security': '2026-11-21',
  '/solutions/purview-hipaa': '2026-12-02',
  '/case-studies/hipaa-medical-scribe-security': '2026-12-02',
  '/case-studies': '2026-12-02',
  '/solutions/private-ai-workspace': '2026-11-21',
  '/resources/microsoft-365-ai-security-checklist': '2026-11-21',
  '/solutions/ai-data-loss-prevention': '2026-11-21',
  '/capabilities': '2026-11-21',
  '/capabilities/microsoft-365-security': '2026-11-21',
  '/': '2026-11-21',
  '/about': '2026-11-21',
  '/solutions/shadow-ai-discovery': '2026-11-21',
  '/solutions/ai-governance': '2026-11-21',
  '/ai-data-risk-check': '2026-11-21',
  '/industries': '2026-11-21',
  '/industries/financial-services': '2026-11-21',
  '/industries/software-companies': '2026-11-21',
  '/industries/manufacturing': '2026-11-21',
  '/resources/ai-acceptable-use-policy-template': '2026-11-21',
  '/resources/shadow-ai-risk-assessment': '2026-11-21'
};
const baseline = '2026-10-10';

export default async function sitemap() {
  if (process.env.SITE_INDEXING_ENABLED !== 'true') return [];
  const updated = baseline;
  let posts = [];
  try { posts = await getPublishedPosts(); } catch (error) { console.error('Blog sitemap entries unavailable:', error.message); }
  const solutionPaths = solutions.filter((item) => !['application-cloud-modernization', 'microsoft-marketplace-engineering', 'healthcare-ai-automation'].includes(item.slug)).map((item) => `/solutions/${item.slug}`);
  const capabilityPaths = ['microsoft-365-security','ai-llm','product-engineering','azure','dotnet','cloud-devops','data-integrations'].map((slug) => `/capabilities/${slug}`);
  const productPaths = ['tekdial','teksocial'].map((slug) => `/products/${slug}`);
  const casePaths = Object.entries(caseStudyDetails).filter(([, d]) => d.published === true).map(([slug]) => `/case-studies/${slug}`);
  const postDates = new Map(posts.map((post) => [`/blog/${post.slug}`, post.updated_at || post.published_at || updated]));
  const urls = [...staticPaths, ...casePaths, ...solutionPaths, ...capabilityPaths, ...productPaths, ...posts.filter((post) => post.slug !== 'hipaa-compliant-ai-healthcare-startups').map((post) => `/blog/${post.slug}`)];
  return urls.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(postDates.get(path) || pageUpdated[path] || updated), changeFrequency: path === '/' ? 'weekly' : 'monthly', priority: path === '/' ? 1 : path.startsWith('/solutions') || path === '/forward-deployed-engineers' || path === '/ai-data-risk-check' ? 0.9 : 0.7 }));
}
