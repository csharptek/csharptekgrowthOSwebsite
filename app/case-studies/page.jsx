import Link from 'next/link';
import Image from 'next/image';
import Icon from '../../components/Icon';
import { caseStudies, solutions } from '../../data/site';
import { getCaseStudyDetail } from '../../data/caseStudies';
import './case-study.css';
import { createPageMetadata } from '../../lib/seo';

export const metadata = { ...createPageMetadata({ title: 'Software Engineering Case Studies', description: 'Csharptek case studies in HIPAA compliance with Microsoft Purview, AI product development, workflow automation, healthcare technology, Azure modernization and SaaS commerce.', path: '/case-studies' }), keywords: ['case studies', 'Microsoft Purview HIPAA case study', 'HIPAA compliance', 'AI medical scribe', 'healthcare software', 'Azure', 'AI product development', 'Microsoft 365 security'] };

const FEATURED = 'hipaa-medical-scribe-security';

const icons = { 'ai-production-engineering': 'spark', 'ai-product-engineering': 'layers', 'intelligent-workflow-automation': 'flow', 'application-cloud-modernization': 'orbit', 'healthcare-ai-automation': 'plus', 'microsoft-marketplace-engineering': 'grid' };

export default function CaseStudiesPage() {
  const groups = solutions.map((solution) => ({ solution, items: caseStudies.filter((item) => item.solution === solution.slug && item.slug !== FEATURED) })).filter((group) => group.items.length);
  const featured = caseStudies.find((item) => item.slug === FEATURED);
  const featuredDetail = featured && getCaseStudyDetail(featured.slug);
  return <>
    <section className="page-hero"><div className="wrap page-hero-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Case studies</div><span className="eyebrow">Project work, connected to buyer problems</span><h1>See what it takes to make ambitious technology work.</h1><p>Explore the systems, integrations and product decisions behind selected engineering engagements.</p></div></section>
    <section className="section"><div className="wrap">
      {featured && <article className="cs-featured"><Link href={`/case-studies/${featured.slug}`} aria-label={`Read the ${featured.name} case study`}><Image src={`/images/brand/case-${featured.slug}.png`} alt="HIPAA-secured AI medical scribe protected with Microsoft Purview and Defender" width={1152} height={896} sizes="(max-width: 760px) 100vw, 50vw" priority/></Link><div><span className="eyebrow">Featured case study · {featured.label}</span><h2><Link href={`/case-studies/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.summary} Read how <Link className="text-link-inline" href="/solutions/microsoft-365-security">Microsoft 365 security</Link> and <Link className="text-link-inline" href="/solutions/ai-data-loss-prevention">data loss prevention</Link> keep PHI HIPAA-compliant.</p>{featuredDetail && <div className="tag-list" style={{ marginBottom: 18 }}>{featuredDetail.technology.slice(0, 5).map((name) => <span key={name}>{name}</span>)}</div>}<Link className="button button-dark" href={`/case-studies/${featured.slug}`}>Read the case study <Icon name="arrow" size={15}/></Link></div></article>}
      {groups.map(({ solution, items }) => <div key={solution.slug} style={{ marginBottom: 64 }}>
        <div className="section-heading" style={{ marginBottom: 24 }}><span className="eyebrow">Selected work</span><h2>{solution.title} case studies</h2><p>{solution.short}</p></div>
        <div className="case-grid">{items.map((item) => {
          const detail = getCaseStudyDetail(item.slug);
          return <article className="case-card" key={item.slug}><Link className="case-art-link" href={`/case-studies/${item.slug}`} aria-label={`Explore ${item.name}`}><div className="case-art"><Image src={`/images/brand/case-${item.slug}.png`} alt={`Illustrative artwork representing ${item.name} engineering work.`} width={1152} height={896} sizes="(max-width: 760px) 50vw, 33vw"/><span className="case-art-mark"><Icon name={icons[item.solution] || 'spark'} size={19}/></span><span className="case-art-label">{item.name}</span></div></Link><div className="case-body"><Link className="case-label case-topic-link" href={`/case-studies/${item.slug}`}>{item.label}</Link><h3><Link className="case-title-link" href={`/case-studies/${item.slug}`}>{item.title}</Link></h3><p>{item.summary}</p>{detail && <div className="tag-list" style={{ marginBottom: 16 }}>{detail.technology.slice(0, 4).map((name) => <span key={name}>{name}</span>)}</div>}<Link href={`/case-studies/${item.slug}`}>Explore the story <Icon name="arrow" size={15}/></Link></div></article>;
        })}</div>
      </div>)}
    </div></section>
  </>;
}
