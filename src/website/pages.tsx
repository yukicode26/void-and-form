import { Link } from 'react-router';
import { Container, Section } from '../components';
import { Metadata } from './Metadata';
import { projects } from './projects';
import { ProjectPreview } from './ProjectViews';
import { photographs } from './photography';
import { ResponsiveImage } from './ResponsiveImage';

export function HomePage() {
  const hero = photographs.monument;
  const selected = [projects[2], projects[3], projects[1]];

  return (
    <>
      <Metadata
        title="Architecture & Interiors, Melbourne"
        description="VOID & FORM is a fictional Melbourne studio exploring architecture as sculpture. Concept studies in mass, light and lived space."
        path="/"
        image={hero.image}
      />
      <section className="vf-monument" aria-labelledby="vf-home-title">
        <Container size="full" className="vf-gutter">
          <div className="vf-home-kicker">
            <p>Architecture &amp; interiors</p>
            <p>Fictional practice · Melbourne</p>
          </div>
          <div className="vf-monument-stage">
            <div className="vf-monument-type">
              <h1 id="vf-home-title">VOID <span>&amp; FORM</span></h1>
              <div className="vf-monument-copy">
                <p>Space with presence.<br />Architecture as a sculptural act.</p>
                <Link className="vf-text-link" to="/projects">Explore the projects</Link>
              </div>
            </div>
            <figure className="vf-monument-image">
              <ResponsiveImage photo={hero} priority sizes="(min-width: 768px) 58vw, 100vw" />
              <figcaption>
                <span>Form study — reference photography, not studio work.</span>
                <a href={hero.source}>{hero.photographer} / Unsplash</a>
              </figcaption>
            </figure>
          </div>
          <div className="vf-home-footnote"><span>Mass. Light. Lived space.</span><span>Concepts, not commissions.</span></div>
        </Container>
      </section>

      <Section spacing="xl" className="vf-manifesto" aria-labelledby="vf-manifesto-title">
        <Container size="full" className="vf-gutter">
          <div className="vf-manifesto-grid">
            <p className="vf-eyebrow">Our point of view</p>
            <h2 id="vf-manifesto-title">Carve out space.<br />Let light do<br /><span>the rest.</span></h2>
            <div className="vf-manifesto-copy">
              <p>A wall with weight. A sharp cut of daylight. A room that changes as you move through it.</p>
              <p>We explore bold forms made for everyday life. Architecture with a clear presence, and space for people to make it their own.</p>
              <Link to="/studio" className="vf-text-link">Meet the studio</Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="xl" className="vf-selected" aria-labelledby="vf-selected-title">
        <Container size="full" className="vf-gutter">
          <div className="vf-selected-heading">
            <div><p className="vf-eyebrow">Studies in space</p><h2 id="vf-selected-title">Selected <br />concepts.</h2></div>
            <div><p>Three explorations.<br />One interest in form.</p><Link className="vf-text-link" to="/projects">View all projects</Link></div>
          </div>
          <div className="vf-project-grid vf-home-projects">
            {selected.map(project => <ProjectPreview key={project.slug} project={project} />)}
          </div>
          <p className="vf-fiction-note">An imagined practice, a real attention to detail. All projects are fictional studies using licensed reference photography.</p>
        </Container>
      </Section>
    </>
  );
}

export function NotFoundPage() {
  return <Section spacing="xl"><Metadata title="Page not found" description="This page could not be found. Explore the fictional VOID & FORM portfolio." path="/404" /><Container size="full" className="vf-gutter vf-error-page"><p className="vf-eyebrow">404 — Page not found</p><h1 className="vf-display">A little<br />off plan.</h1><p>This space doesn’t exist. Let’s find one that does.</p><div className="flex gap-8"><Link className="vf-text-link" to="/">Back to home</Link><Link className="vf-text-link" to="/projects">Explore projects</Link></div></Container></Section>;
}
