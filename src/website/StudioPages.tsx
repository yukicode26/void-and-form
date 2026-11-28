import { Link } from 'react-router';
import { Container, Section } from '../components';
import { EnquiryForm } from './EnquiryForm';
import { Metadata } from './Metadata';
import { ResponsiveImage } from './ResponsiveImage';
import { projects } from './projects';

export function StudioPage() {
  return <>
    <Metadata title="Studio" description="The thinking behind VOID & FORM: a fictional Melbourne practice shaped by light, honest materials and everyday life." path="/studio" image="colonnade" />
    <Section spacing="xl" className="vf-page-head"><Container size="full" className="vf-gutter"><p className="vf-eyebrow">The studio</p><h1 className="vf-display mt-6">Less noise.<br />More meaning.</h1><div className="vf-page-intro"><p>Architecture starts with paying attention.</p><p>Melbourne, Australia<br />An independent, fictional practice</p></div></Container></Section>
    <Section spacing="lg"><Container size="full" className="vf-gutter"><div className="vf-detail-grid">
      <figure><ResponsiveImage photo={projects[2]} className="vf-studio-photo" priority sizes="(min-width: 768px) 50vw, 100vw" /><figcaption className="vf-photo-credit">A study in rhythm and shade. Reference photo by <a href={projects[2].source}>Jonathan Lim / Unsplash</a>, photographed in Ottawa. Not our studio or work.</figcaption></figure>
      <div><p className="vf-lead">We’re interested in the spaces between things. Inside and outside. Old and new. A busy day and a quiet room.</p><p className="mt-8 leading-relaxed max-w-prose">VOID &amp; FORM imagines an architecture practice grounded in Melbourne life. Homes that make daily routines easier. Interiors that feel good to spend time in. Places that belong to their surroundings.</p><p className="mt-6 leading-relaxed max-w-prose">Our concept work explores a simple question: what could we leave out to make more room for living?</p><Link className="vf-text-link mt-8" to="/projects">Explore our thinking through projects</Link></div>
    </div></Container></Section>
    <Section spacing="xl"><Container size="full" className="vf-gutter"><div className="vf-story-grid"><p className="vf-eyebrow">What matters to us</p><div className="vf-principles">
      <article><h2>Begin with the place.</h2><p>Listen to the brief. Notice the light, the street and the things already worth keeping.</p></article>
      <article><h2>Make materials count.</h2><p>Choose a small palette with purpose. Consider how surfaces feel, wear and meet.</p></article>
      <article><h2>Leave room for life.</h2><p>Design around daily use. Good spaces should be clear, comfortable and easy to make your own.</p></article>
    </div></div><p className="vf-fiction-note">VOID &amp; FORM is a fictional portfolio project. It does not represent a registered architecture practice or offer real professional services.</p></Container></Section>
  </>;
}

const services = [
  { title: 'Architecture', text: 'A home, an addition, a different way to use what is already there. We explore the whole picture, from the site to the smallest threshold.', scope: 'New homes · Renovations · Small-scale additions', project: 'stone-house' },
  { title: 'Interiors', text: 'Rooms that work as well as they feel. We bring layout, light and materials together around the way a space will be used.', scope: 'Residential interiors · Spatial planning · Material palettes', project: 'timber-fold' },
  { title: 'Design consultation', text: 'A clear place to start. An early conversation to explore a brief, test ideas and understand what a project might need.', scope: 'Brief development · Early concepts · Design direction', project: 'still-room' },
];

export function ServicesPage() {
  return <>
    <Metadata title="Services" description="Explore the fictional VOID & FORM service approach: architecture, interiors and early design consultation in Melbourne." path="/services" />
    <Section spacing="xl" className="vf-page-head"><Container size="full" className="vf-gutter"><p className="vf-eyebrow">How we could help</p><h1 className="vf-display mt-6">From first thought<br />to considered space.</h1><div className="vf-page-intro"><p>A joined-up approach to architecture and interiors.</p><p>Illustrative services for a fictional studio.<br />No real commissions are accepted.</p></div></Container></Section>
    <Section spacing="sm"><Container size="full" className="vf-gutter"><div className="vf-service-list">{services.map(service => <article key={service.title} className="vf-service-row"><h2 className="vf-heading">{service.title}</h2><div><p className="vf-lead">{service.text}</p><p className="text-sm text-muted mt-6 leading-relaxed">{service.scope}</p><Link className="vf-text-link mt-6" to={`/projects/${service.project}`}>View a related concept</Link></div></article>)}</div></Container></Section>
    <Section spacing="xl" variant="surface"><Container size="full" className="vf-gutter"><div className="vf-story-grid"><p className="vf-eyebrow">The proposed process</p><div><h2 className="vf-heading">A conversation,<br />then a clear direction.</h2><ol className="vf-process mt-10"><li><h3>Listen</h3><p>Understand the place, the people and the brief.</p></li><li><h3>Explore</h3><p>Test the plan, the light and a small set of ideas.</p></li><li><h3>Refine</h3><p>Bring the chosen direction into focus, together.</p></li></ol><Link to="/contact" className="vf-text-link mt-10">Try a demo enquiry</Link></div></div></Container></Section>
  </>;
}

export function ContactPage() {
  return <>
    <Metadata title="Contact" description="Try the VOID & FORM demo enquiry form. Sample details only: no message is sent, stored or shared." path="/contact" />
    <Section spacing="xl" className="vf-page-head"><Container size="full" className="vf-gutter"><p className="vf-eyebrow">Start a conversation</p><h1 className="vf-display mt-6">Every space starts<br />with a thought.</h1></Container></Section>
    <Section spacing="lg"><Container size="full" className="vf-gutter"><div className="vf-contact-grid"><div><h2 className="vf-heading">What’s on<br />your mind?</h2><p className="mt-8 max-w-sm leading-relaxed">A place to call home. A room that needs rethinking. An idea you’re still finding words for.</p><p className="mt-6 max-w-sm text-muted leading-relaxed">This is a fictional Melbourne studio. Try the form with sample details to see how an enquiry would work.</p><p className="vf-eyebrow mt-12">Melbourne, Australia</p><p className="mt-2 text-sm text-muted">Demo enquiries only</p></div><EnquiryForm /></div></Container></Section>
  </>;
}
