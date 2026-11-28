import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router';
import { Button, Container, Section } from '../components';
import { HomePage, NotFoundPage } from './pages';
import { ProjectsPage, ProjectDetailPage } from './ProjectViews';
import { ContactPage, ServicesPage, StudioPage } from './StudioPages';
import './website.css';

const navigation = [
  ['Projects', '/projects'], ['Studio', '/studio'],
  ['Services', '/services'], ['Contact', '/contact'],
] as const;

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header className="vf-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) { setOpen(false); trigger.current?.focus(); }
    }}>
      <Container size="full" className="vf-gutter">
        <div className="flex min-h-24 flex-wrap items-center justify-between gap-x-6">
          <Link to="/" aria-label="VOID & FORM home" className="vf-logo">VOID &amp; FORM</Link>
          <p className="vf-header-note">Architecture &amp; interiors<br />Melbourne, Australia</p>
          <Button ref={trigger} className="vf-menu-button" variant="secondary" aria-expanded={open} aria-controls="vf-navigation" onClick={() => setOpen(!open)}>{open ? 'Close menu' : 'Menu'}</Button>
          <nav id="vf-navigation" aria-label="Main navigation" className={`vf-nav ${open ? 'is-open' : ''}`}>
            {navigation.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </nav>
        </div>
      </Container>
    </header>
  );
}

function SiteLayout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      main.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
      previousPath.current = pathname;
    }
  }, [pathname]);
  return (
    <div className="vf-site" data-theme="light">
      <a className="vf-skip" href="#vf-main">Skip to content</a>
      <SiteHeader key={pathname} />
      <main id="vf-main" ref={main} tabIndex={-1}><Outlet /></main>
      <footer>
        <Section spacing="xl" className="vf-footer">
          <Container size="full" className="vf-gutter">
            <div className="grid gap-10 md:grid-cols-2">
              <div><p className="vf-eyebrow">A place to begin</p><Link className="vf-footer-invite" to="/contact">Give your idea <br />a form.</Link></div>
              <div className="flex flex-col items-start justify-between gap-8 md:items-end">
                <Link className="vf-text-link" to="/contact">Start a conversation</Link>
                <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">{navigation.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
              </div>
            </div>
            <div className="vf-footer-bottom"><span>VOID &amp; FORM — Melbourne</span><p>Fictional studio. Concept projects. Demo enquiries only.</p><span>© 2026</span></div>
          </Container>
        </Section>
      </footer>
    </div>
  );
}

export function Website() {
  return <Routes><Route element={<SiteLayout />}><Route index element={<HomePage />} /><Route path="projects" element={<ProjectsPage />} /><Route path="projects/:slug" element={<ProjectDetailPage />} /><Route path="studio" element={<StudioPage />} /><Route path="services" element={<ServicesPage />} /><Route path="contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes>;
}
