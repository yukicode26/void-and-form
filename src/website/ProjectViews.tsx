import { Link, useParams, useSearchParams } from 'react-router';
import { Button, Container, Section } from '../components';
import { categories, projects, type Project } from './projects';
import { Metadata } from './Metadata';
import { NotFoundPage } from './pages';
import { ResponsiveImage } from './ResponsiveImage';

export function ProjectPreview({ project, priority = false }: { project: Project; priority?: boolean }) {
  return <article className={`vf-project-preview vf-project-${project.image}`}>
    <Link to={`/projects/${project.slug}`} className="vf-project-link">
      <ResponsiveImage photo={project} priority={priority} sizes="(min-width: 768px) 60vw, 100vw" />
      <div className="flex items-start justify-between gap-4 pt-4"><h3>{project.title}</h3><span className="vf-project-category">{project.category}</span></div>
      <p className="vf-project-location">{project.location} · Fictional concept</p>
    </Link>
  </article>;
}

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get('category') || 'All';
  const visible = projects.filter(project => selected === 'All' || project.category.toLowerCase() === selected.toLowerCase());
  function filter(category: string) {
    setSearchParams(previous => {
      const next = new URLSearchParams(previous);
      if (category === 'All') next.delete('category'); else next.set('category', category.toLowerCase());
      return next;
    }, { preventScrollReset: true });
  }
  return <>
    <Metadata title="Projects" description="Four fictional studies in residential architecture, interiors and public space. Explore the VOID & FORM concept portfolio." path="/projects" />
    <Section spacing="xl" className="vf-page-head"><Container size="full" className="vf-gutter">
      <p className="vf-eyebrow">An evolving collection</p><h1 className="vf-display mt-6">Space, considered.</h1>
      <div className="vf-page-intro"><p>Different briefs. A shared belief in doing less, with care.</p><p>Four fictional concept studies.<br />Licensed reference photography, not built work.</p></div>
    </Container></Section>
    <Section spacing="sm"><Container size="full" className="vf-gutter">
      <div className="vf-filter-bar"><div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-6 gap-y-2">
        {categories.map(category => <Button key={category} variant="secondary" className="vf-filter" aria-pressed={selected.toLowerCase() === category.toLowerCase()} onClick={() => filter(category)}>{category}</Button>)}
      </div><p role="status" className="text-sm text-muted">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p></div>
      <h2 className="sr-only">Project collection</h2>
      {visible.length ? <div className="vf-project-grid">{visible.map((project, index) => <ProjectPreview key={project.slug} project={project} priority={index === 0} />)}</div> : <div className="py-20"><p>No projects match this category.</p><Button variant="secondary" className="mt-6" onClick={() => filter('All')}>Show all projects</Button></div>}
    </Container></Section>
  </>;
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) return <NotFoundPage />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <>
    <Metadata title={project.title} description={`${project.summary} A fictional ${project.category.toLowerCase()} concept by VOID & FORM.`} path={`/projects/${project.slug}`} image={project.image} />
    <Section spacing="lg" className="vf-page-head"><Container size="full" className="vf-gutter">
      <Link to={`/projects?category=${project.category.toLowerCase()}`} className="vf-text-link">All {project.category.toLowerCase()} projects</Link>
      <h1 className="vf-display mt-10">{project.title}</h1>
      <div className="vf-detail-heading"><p className="vf-lead">{project.summary}</p><dl className="vf-project-facts"><div><dt>Discipline</dt><dd>{project.category}</dd></div><div><dt>Proposed setting</dt><dd>{project.location}, Melbourne</dd></div><div><dt>Study year</dt><dd>{project.year}</dd></div><div><dt>Status</dt><dd>Fictional concept · Unbuilt</dd></div></dl></div>
      <ResponsiveImage photo={project} priority className="vf-project-hero" />
      <p className="vf-photo-credit">Reference photograph by <a href={project.source}>{project.photographer} on Unsplash</a>. The pictured building is not work by VOID &amp; FORM.</p>
    </Container></Section>
    <Section spacing="xl"><Container size="full" className="vf-gutter"><div className="vf-story-grid">
      <p className="vf-eyebrow">The idea</p><div><h2 className="vf-heading">{project.title === 'Stone House' ? 'Weight. Light. Shelter.' : project.title === 'Timber Fold' ? 'A reason to pause.' : project.title === 'Public Threshold' ? 'Room for everyone.' : 'Only what matters.'}</h2><p className="vf-lead mt-8">{project.idea}</p><p className="mt-6 max-w-prose leading-relaxed">{project.approach}</p></div>
    </div></Container></Section>
    <Section spacing="lg" variant="surface"><Container size="full" className="vf-gutter"><div className="vf-detail-grid">
      <figure><ResponsiveImage photo={project} detail className="vf-detail-crop" sizes="(min-width: 768px) 50vw, 100vw" /><figcaption className="vf-photo-credit">Material study — a closer crop of the same reference photograph.</figcaption></figure>
      <div className="vf-material-copy"><p className="vf-eyebrow">Material &amp; feeling</p><h2 className="vf-heading mt-6">{project.materials}</h2><p className="mt-8 max-w-prose leading-relaxed">This is a design exercise, not a completed commission. The image sets a mood for the concept; the location and brief are imagined.</p><Link className="vf-text-link mt-8" to="/contact">Discuss a space like this</Link></div>
    </div></Container></Section>
    <Section spacing="xl"><Container size="full" className="vf-gutter"><p className="vf-eyebrow">Next concept</p><Link className="vf-next-project" to={`/projects/${next.slug}`}>{next.title}</Link></Container></Section>
  </>;
}
