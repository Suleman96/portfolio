import { Arrow, Glyph } from '../components/Icon';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { StatusPill } from '../components/ProjectCard';
import { ProqVisual } from '../components/ProqVisual';
import { projects, type Text } from '../data';
import { useT } from '../lang';
import { href } from '../router';

function Block({ title, items, kind }: { title: Text; items?: Text[]; kind: string }) {
  const t = useT();
  if (!items?.length) return null;
  return (
    <section className={`panel block ${kind}`}>
      <h2>{t(title)}</h2>
      <ul>{items.map((item, i) => <li key={i}>{t(item)}</li>)}</ul>
    </section>
  );
}

export function ProjectPage({ id }: { id: string }) {
  const t = useT();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  useEffect(() => {
    if (project) document.title = `${t(project.title)} | Muhammad Suleman`;
  }, [project, t]);

  if (!project) {
    return (
      <main id="main" tabIndex={-1} className="page wrap">
        <h1 className="page-title">{t(['Project not found', 'Projekt nicht gefunden'])}</h1>
        <a className="btn" href={href.work}>← {t(['All projects', 'Alle Projekte'])}</a>
      </main>
    );
  }
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index + projects.length - 1) % projects.length];

  return (
    <main id="main" tabIndex={-1} className="page wrap case">
      <a className="link" href={href.work}>← {t(['All projects', 'Alle Projekte'])}</a>
      <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="case-head">
        <span className="case-icon" aria-hidden="true"><Glyph glyph={project.icon} size={28} /></span>
        <StatusPill project={project} />
        <h1 className="page-title">{t(project.title)}</h1>
        <p className="lead">{t(project.tagline)}</p>
      </motion.header>
      <dl className="facts">
        <div><dt>{t(['My role', 'Meine Rolle'])}</dt><dd>{t(project.role)}</dd></div>
        <div><dt>{t(['Year', 'Jahr'])}</dt><dd>{project.year}</dd></div>
        <div><dt>Stack</dt><dd><ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></dd></div>
      </dl>
      <motion.div className="case-grid" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <section className="panel block challenge">
          <h2>{t(['The challenge', 'Die Aufgabe'])}</h2>
          <p>{t(project.problem)}</p>
        </section>
        <Block kind="results" title={['Results', 'Ergebnisse']} items={project.results} />
        <Block kind="built" title={['What I built', 'Was ich gebaut habe']} items={project.built} />
        <Block kind="next" title={['Next steps', 'Nächste Schritte']} items={project.next} />
      </motion.div>
      {project.visual === 'proq' && <ProqVisual />}
      {(project.links || project.note) && (
        <div className="case-links">
          {project.links?.map((l) => <a key={l.url} className="btn primary" href={l.url} target="_blank" rel="noopener noreferrer">{t(l.label)} <Arrow out /></a>)}
          {project.note && <p className="note">{t(project.note)}</p>}
        </div>
      )}
      <nav className="pager" aria-label={t(['More projects', 'Weitere Projekte'])}>
        <a className="panel" href={href.project(prev.id)}><span className="tag">← {t(['Previous', 'Vorheriges'])}</span>{t(prev.title)}</a>
        <a className="panel" href={href.project(next.id)}><span className="tag">{t(['Next', 'Nächstes'])} <Arrow /></span>{t(next.title)}</a>
      </nav>
    </main>
  );
}
