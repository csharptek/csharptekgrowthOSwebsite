import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Icon from '../../../components/Icon';
import { caseStudies, getSolution, solutionHref } from '../../../data/site';
import { getCaseStudyDetail } from '../../../data/caseStudies';
import '../case-study.css';
import { createPageMetadata } from '../../../lib/seo';

const siteUrl = 'https://www.csharptek.com';
const indexingEnabled = process.env.SITE_INDEXING_ENABLED === 'true';

// Renders "[text](href)" inside case-study strings as real links (internal via next/link, external in a new tab).
function Rich({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(href.startsWith('/')
      ? <Link key={k++} className="text-link-inline" href={href}>{label}</Link>
      : <a key={k++} className="text-link-inline" href={href} target="_blank" rel="noopener noreferrer">{label}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function generateStaticParams() { return caseStudies.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = caseStudies.find((study) => study.slug === slug);
  const detail = getCaseStudyDetail(slug);
  if (!item) return {};
  const indexable = indexingEnabled && detail?.published === true;
  const solutionTitle = getSolution(item.solution)?.title || 'Engineering';
  // Keep titles under ~60 characters with the " | Csharptek" suffix; drop the solution name when too long.
  const fullTitle = `${item.name} case study: ${solutionTitle}`;
  const pageTitle = detail?.seo?.title || (fullTitle.length <= 50 ? fullTitle : `${item.name} case study`);
  const description = detail?.seo?.description || item.summary;
  return { ...createPageMetadata({ title: pageTitle, description, path: `/case-studies/${slug}`, image: `/images/brand/case-${slug}.png`, type: 'article' }), ...(detail?.seo?.keywords ? { keywords: detail.seo.keywords } : {}), robots: { index: indexable, follow: indexingEnabled } };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const item = caseStudies.find((study) => study.slug === slug);
  if (!item) notFound();
  const detail = getCaseStudyDetail(slug);
  if (!detail) notFound();
  const solution = getSolution(item.solution);
  const initiative = encodeURIComponent(solution?.title || 'Case study');
  const related = caseStudies.filter((study) => study.slug !== slug && study.solution === item.solution).slice(0, 3);
  const others = related.length ? related : caseStudies.filter((study) => study.slug !== slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": item.title,
    "description": detail.seo?.description || item.summary,
    "url": `${siteUrl}/case-studies/${slug}`,
    "image": `${siteUrl}/images/brand/case-${slug}.png`,
    ...(detail.seo?.keywords ? { "keywords": detail.seo.keywords.join(', ') } : {}),
    "isPartOf": { "@type": "WebSite", "url": siteUrl },
    "author": { "@type": "Organization", "name": "Csharptek" },
    "publisher": { "@type": "Organization", "name": "Csharptek", "url": siteUrl, "logo": { "@type": "ImageObject", "url": `${siteUrl}/csharptek-logo.png` } }
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}/>
    <section className="page-hero case-detail-hero"><div className="wrap page-hero-art-inner"><div className="page-hero-inner"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/case-studies">Case studies</Link><span>/</span>{item.name}</div><span className="eyebrow">{item.label}</span><h1>{item.title}</h1><p>{item.summary}</p><div className="detail-meta"><span>Engineering story</span><span>{solution?.title}</span></div></div><figure className="brand-artwork"><Image src={`/images/brand/case-${item.slug}.png`} alt={`Illustrative artwork representing ${item.name} engineering work.`} width={1152} height={896} sizes="(max-width: 760px) 100vw, 42vw" priority/></figure></div></section>

    <div className="wrap"><div className="cs-facts">{detail.facts.map((fact) => <div className="cs-fact" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}</div></div>

    <div className="wrap">
      <section className="cs-block"><span className="eyebrow">Business challenge</span><h2>The problem behind the build.</h2>{detail.challenge.map((text) => <p key={text}><Rich text={text}/></p>)}</section>

      <section className="cs-block"><span className="eyebrow">What Csharptek built</span><h2>The system we delivered.</h2>{detail.built.map((text) => <p key={text}><Rich text={text}/></p>)}</section>

      <section className="cs-block"><span className="eyebrow">Architecture</span><h2>How the parts fit together.</h2><div className="cs-arch-grid">{detail.architecture.map((part, index) => <div className="cs-arch-card" key={part.title}><i>{String(index + 1).padStart(2, '0')}</i><h3>{part.title}</h3><p>{part.text}</p></div>)}</div></section>

      <section className="cs-block content-grid"><div><span className="eyebrow">Engineering details</span><h2>Where the engineering mattered.</h2><ul className="check-list">{detail.engineering.map((point) => <li key={point}><Icon name="check" size={16}/><span><Rich text={point}/></span></li>)}</ul></div><aside className="content-panel"><span className="eyebrow">Integrations</span><h3>Connected systems</h3><div className="tag-list">{detail.integrations.map((name) => <span key={name}>{name}</span>)}</div></aside></section>

      <section className="cs-block"><span className="eyebrow">Delivery outcomes</span><h2>What was delivered.</h2><ul className="check-list">{detail.results.map((point) => <li key={point}><Icon name="check" size={16}/><span><Rich text={point}/></span></li>)}</ul></section>

      <section className="cs-block"><span className="eyebrow">Technology</span><h2>Built with.</h2><div className="tag-list">{detail.technology.map((name) => <span key={name}>{name}</span>)}</div></section>

      {detail.links?.length > 0 && <section className="cs-block"><span className="eyebrow">Related resources</span><h2>Keep exploring.</h2><ul className="check-list">{detail.links.map((l) => <li key={l.href}><Icon name="arrow" size={16}/><Link className="text-link-inline" href={l.href}>{l.text}</Link></li>)}</ul></section>}
      <section className="cs-block content-grid"><div><span className="eyebrow">Related solution</span><h2>{solution?.title}</h2><p>{solution?.short}</p></div><aside className="content-panel"><h3>Explore this solution</h3><p>{solution?.buyer}</p><Link className="button button-dark" href={solutionHref(item.solution)}>View {solution?.title} <Icon name="arrow" size={15}/></Link></aside></section>

      <div className="cs-cta"><div><h3>Have a similar initiative?</h3><p>Talk through the problem and the systems already in place.</p></div><Link className="button" data-track="cta" href={`/contact?initiative=${initiative}`}>Discuss Your Initiative <Icon name="arrow" size={16}/></Link></div>

      <section className="cs-related"><h2>More engineering stories</h2><div className="case-grid">{others.map((study) => <article className="case-card" key={study.slug}><div className="case-body"><Link className="case-label case-topic-link" href={`/case-studies/${study.slug}`}>{study.label}</Link><h3><Link className="case-title-link" href={`/case-studies/${study.slug}`}>{study.title}</Link></h3><p>{study.summary}</p><Link href={`/case-studies/${study.slug}`}>Explore the story <Icon name="arrow" size={15}/></Link></div></article>)}</div></section>
    </div>
    <div style={{height:96}}/>
  </>;
}
