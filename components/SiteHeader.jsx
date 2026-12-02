'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import Icon from './Icon';

const groups = {
  solutions: {
    title: 'Solutions',
    href: '/solutions',
    sections: [
      ['AI data protection', [
        ['/solutions/ai-data-loss-prevention', 'AI Data Leak Prevention'],
        ['/solutions/shadow-ai-discovery', 'Shadow AI Discovery'],
        ['/solutions/ai-governance', 'AI Governance'],
        ['/solutions/microsoft-365-security', 'Microsoft 365 Security'],
        ['/solutions/purview-hipaa', 'Microsoft Purview for HIPAA'],
        ['/solutions/private-ai-workspace', 'Private AI Workspace'],
        ['/ai-data-risk-check', 'AI Data Risk Check']
      ]],
      ['AI & engineering', [
        ['/solutions/ai-production-engineering', 'Production AI & RAG Systems'],
        ['/solutions/ai-product-engineering', 'Custom AI Software & Products'],
        ['/solutions/ai-agent-development', 'Custom AI Agents'],
        ['/solutions/microsoft-365-copilot-readiness', 'Microsoft 365 Copilot Readiness'],
        ['/solutions/intelligent-workflow-automation', 'Workflow & Process Automation'],
        ['/azure-app-modernization-services', 'Azure & .NET Modernization'],
        ['/solutions/agency-development-partner', 'Agency & MSP Partner'],
        ['/forward-deployed-engineers', 'Forward-Deployed Engineers'],
        ['/dedicated-developers', 'Dedicated Developers']
      ]]
    ]
  },
  industries: {
    title: 'Industries',
    href: '/industries',
    items: [
      ['/industries/financial-services', 'Financial Services'],
      ['/industries/software-companies', 'Software & IT Services'],
      ['/industries/manufacturing', 'Manufacturing & Pharma'],
      ['/industries/technology-saas', 'Technology & SaaS']
    ]
  },
  capabilities: {
    title: 'Capabilities',
    href: '/capabilities',
    items: [
      ['/capabilities/microsoft-365-security', 'Microsoft 365 Security & Data Protection'],
      ['/capabilities/ai-llm', 'AI & LLM Engineering'],
      ['/capabilities/product-engineering', 'Product Engineering'],
      ['/capabilities/azure', 'Azure'],
      ['/capabilities/dotnet', '.NET'],
      ['/capabilities/cloud-devops', 'Cloud & DevOps'],
      ['/capabilities/data-integrations', 'Data & Integrations']
    ]
  },
  products: {
    title: 'Products',
    href: '/products',
    items: [
      ['/products/tekdial', 'TekDial'],
      ['/products/teksocial', 'TekSocial'],
    ]
  },
  company: {
    title: 'Company',
    href: '/about',
    items: [
      ['/about', 'About'],
      ['/leadership', 'Leadership'],
      ['/careers', 'Careers'],
      ['/contact', 'Contact']
    ]
  }
};

function MenuPanel({ menu, close, reduceMotion }) {
  const data = groups[menu];
  return <motion.div
    id={`header-menu-panel-${menu}`}
    className="mega-menu"
    role="region"
    aria-label={`${data.title} menu`}
    initial={reduceMotion ? false : { opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
  >
    {data.sections ? data.sections.map(([title, items]) => <div key={title}>
      <div className="mega-section-title">{title}</div>
      <div className="mega-links">
        {items.map(([href, label]) => <Link href={href} key={href} onClick={close}><span>{label}</span></Link>)}
      </div>
    </div>) : <div className="mega-links">
      {data.items.map(([href, label]) => <Link href={href} key={href} onClick={close}>
        <span>{label}</span>
      </Link>)}
    </div>}
  </motion.div>;
}

function MenuTrigger({ id, active, onToggle, onHover }) {
  return <button
    className={`nav-label ${active ? 'is-active' : ''}`}
    type="button"
    aria-expanded={active}
    aria-controls={`header-menu-panel-${id}`}
    onClick={() => onToggle(id)}
    onMouseEnter={() => onHover(id)}
    onFocus={() => onHover(id)}
  >
    {groups[id].title}
  </button>;
}

function MenuGroup({ id, activeMenu, onToggle, onHover, close, reduceMotion }) {
  return <div className="nav-group">
    <MenuTrigger id={id} active={activeMenu === id} onToggle={onToggle} onHover={onHover}/>
    <AnimatePresence initial={false} mode="wait">
      {activeMenu === id && <MenuPanel key={id} menu={id} close={close} reduceMotion={reduceMotion}/>}
    </AnimatePresence>
    {activeMenu !== id && <div hidden>{(groups[id].sections ? groups[id].sections.flatMap(([, items]) => items) : groups[id].items).map(([href, label]) => <Link key={href} href={href} tabIndex={-1}>{label}</Link>)}</div>}
  </div>;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const headerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const close = () => { setOpen(false); setActiveMenu(null); };
  const dismissDesktopMenu = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActiveMenu(null);
  };
  const toggleMenu = (id) => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      // Desktop hover/focus may already have opened this menu before the click.
      // Keep it open on click; pointer leave, Escape, or an outside click closes it.
      setActiveMenu(id);
      return;
    }
    setActiveMenu((current) => current === id ? null : id);
  };
  const hoverMenu = (id) => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActiveMenu(id); };

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') close(); };
    const onPointerDown = (event) => { if (!headerRef.current?.contains(event.target)) close(); };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <header ref={headerRef} className="site-header" onMouseLeave={() => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActiveMenu(null); }}>
    <div className="header-inner wrap">
      <Link href="/" className="brand" aria-label="Csharptek home" onMouseEnter={dismissDesktopMenu} onFocus={dismissDesktopMenu} onClick={close}>
        <Image src="/csharptek-logo.png" alt="Csharptek logo" width={1024} height={191} sizes="220px" priority className="brand-logo" />
      </Link>
      <button className="mobile-menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => { setOpen(!open); setActiveMenu(null); }}>
        <Icon name={open ? 'close' : 'menu'} size={22}/>
      </button>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <MenuGroup id="solutions" activeMenu={activeMenu} onToggle={toggleMenu} onHover={hoverMenu} close={close} reduceMotion={reduceMotion}/>
        <Link href="/case-studies" onMouseEnter={dismissDesktopMenu} onFocus={dismissDesktopMenu} onClick={close}>Case studies</Link>
        <MenuGroup id="industries" activeMenu={activeMenu} onToggle={toggleMenu} onHover={hoverMenu} close={close} reduceMotion={reduceMotion}/>
        <MenuGroup id="capabilities" activeMenu={activeMenu} onToggle={toggleMenu} onHover={hoverMenu} close={close} reduceMotion={reduceMotion}/>
        <Link href="/blog" onMouseEnter={dismissDesktopMenu} onFocus={dismissDesktopMenu} onClick={close}>Insights</Link>
        <MenuGroup id="products" activeMenu={activeMenu} onToggle={toggleMenu} onHover={hoverMenu} close={close} reduceMotion={reduceMotion}/>
        <MenuGroup id="company" activeMenu={activeMenu} onToggle={toggleMenu} onHover={hoverMenu} close={close} reduceMotion={reduceMotion}/>
        <Link href="/contact" className="nav-cta" onMouseEnter={dismissDesktopMenu} onFocus={dismissDesktopMenu} onClick={close}>Discuss Your Initiative</Link>
      </nav>
    </div>
    {open && <button className="nav-backdrop" type="button" aria-label="Close navigation" onClick={close}/>}
  </header>;
}
