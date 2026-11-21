import Link from 'next/link';
import Icon from '../../components/Icon';
import Faq from '../../components/Faq';
import { devPackages as fdePackages } from '../../data/fdePackages';
import { createPageMetadata } from '../../lib/seo';

const siteUrl = 'https://www.csharptek.com';

export const metadata = createPageMetadata({
  title: 'Dedicated Developers: React, .NET and Full-Stack',
  description: 'Dedicated React, .NET and full-stack developers who join your sprint within days and ship from the first week. One developer or a small team, monthly.',
  path: '/dedicated-developers'
});

const steps = [
  ['15-minute call', 'You tell us the role, the stack and the sprint goal.'],
  ['Developer profile', 'We share the developer we would place, usually within a day.'],
  ['Intro call', 'You meet the developer before anything starts.'],
  ['In your sprint within days', 'Your repo, your tools, your standups. Shipping from week one.']
];

const faqs = [
  ['How fast can a developer start?', 'Usually within days of the intro call. There is no recruiting cycle: we place developers who already work on your stack.'],
  ['Which stacks do your developers cover?', 'React, Next.js, .NET and C#, Node.js and Python, on Azure or AWS.'],
  ['Do they work in our tools and process?', 'Yes. Your repository, your sprint board, your code review and your standups.'],
  ['Which time zones do you work with?', 'US, UK, Europe and Australia, with a daily overlap window agreed up front.'],
  ['Is there a long contract?', 'No. Monthly, with a 30-day notice period. Scale up or down as your roadmap changes.']
];

export default function DedicatedDevelopersPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'Dedicated developers', serviceType: 'Staff augmentation',
    provider: { '@type': 'Organization', name: 'Csharptek', url: siteUrl }, url: `${siteUrl}/dedicated-developers`,
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Engagement packages', itemListElement: fdePackages.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.name, description: p.summary } })) }
  };
  return <>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Dedicated developers</div>
      <span className="eyebrow">Developers inside your sprint</span>
      <h1>Dedicated developers who start in days, not months.</h1>
      <p>Hiring a developer takes months and your roadmap doesn’t wait. Our React, .NET and full-stack developers join your sprint quickly and ship from the first week, alongside your hire or instead of it.</p>
      <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link className="button" href="/book-a-call?topic=Dedicated%20developers" data-track="cta">Book a 15-minute call <Icon name="arrow" size={16}/></Link>
        <a className="button button-dark" href="#packages">See the packages</a>
      </div>
    </div></section>

    <section className="section" id="packages"><div className="wrap">
      <div className="section-heading"><span className="eyebrow">Packages</span><h2>Pick the shape of help you need.</h2><p>One developer or a small team, monthly, with a quick start. Need an engineer to take customer deployments live? See <Link href="/forward-deployed-engineers">forward-deployed engineers</Link>.</p></div>
      <div className="solution-grid fde-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {fdePackages.map((p) => <div className="solution-card" id={p.id} key={p.key} style={{ minHeight: 0 }}>
          <div className="solution-top"><span className="solution-number">PACKAGE</span><span className="solution-card-icon"><Icon name={p.icon} size={19}/></span></div>
          <h3>{p.name}</h3>
          <p style={{ fontWeight: 600, marginBottom: 10 }}>{p.who}</p>
          <p>{p.summary}</p>
          <ul className="check-list" style={{ margin: '16px 0 0' }}>{p.includes.map((x) => <li key={x}><Icon name="check" size={15}/>{x}</li>)}</ul>
          <Link className="solution-link" href={`/book-a-call?topic=${encodeURIComponent(p.name)}`} data-track="cta">Talk about this package <Icon name="arrow" size={15}/></Link>
        </div>)}
      </div>
    </div></section>

    <section className="section-tight"><div className="wrap content-grid">
      <div><span className="eyebrow">How it starts</span><h2>From call to developer in your standup.</h2>
        <ul className="check-list">{steps.map(([t, d]) => <li key={t}><Icon name="check" size={16}/><span><strong>{t}.</strong> {d}</span></li>)}</ul>
      </div>
      <aside className="content-panel"><span className="eyebrow">Why Csharptek</span><h3>Microsoft-certified engineers, used to customer-facing work</h3>
        <p>Our engineers have shipped Azure, .NET and AI integrations for SaaS companies, agencies and product teams in the US, UK, Europe and the Middle East. See <Link href="/case-studies">case studies</Link> or the <Link href="/solutions/agency-development-partner">agency and MSP partner</Link> model.</p>
        <Link className="button button-dark" href="/book-a-call?topic=Dedicated%20developers">Book a call <Icon name="arrow" size={15}/></Link>
      </aside>
    </div></section>

    <Faq items={faqs} title="Questions about dedicated developers"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
  </>;
}
