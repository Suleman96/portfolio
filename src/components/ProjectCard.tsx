import { Arrow, Glyph } from './Icon';
import type { Project } from '../data';
import { useT } from '../lang';
import { href } from '../router';
import { Tilt } from './Tilt';

export function StatusPill({ project }: { project: Project }) {
  const t = useT();
  return <span className={`pill is-${project.status}`}><b aria-hidden="true" />{t(project.statusText)}</span>;
}

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const t = useT();
  return (
    <Tilt className={`panel project ${large ? 'large' : ''}`}>
      <div className="card-top">
        <span className="icon" aria-hidden="true"><Glyph glyph={project.icon} /></span>
        <span className="year">{project.year}</span>
      </div>
      <StatusPill project={project} />
      <h3><a className="stretch" href={href.project(project.id)}>{t(project.title)}</a></h3>
      <p>{t(project.tagline)}</p>
      {large && project.results && <ul className="wins">{project.results.slice(0, 2).map((r, i) => <li key={i}>{t(r)}</li>)}</ul>}
      <ul className="tags">{project.tags.slice(0, large ? 6 : 4).map((tag) => <li key={tag}>{tag}</li>)}</ul>
      <span className="more" aria-hidden="true">{t(['Read case study', 'Fallstudie lesen'])} <Arrow /></span>
    </Tilt>
  );
}
