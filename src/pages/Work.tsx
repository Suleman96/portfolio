import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Section } from '../components/Section';
import { categories, projects, type Category } from '../data';
import { useT } from '../lang';

export function Work() {
  const t = useT();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const shown = projects.filter((p) => filter === 'all' || p.cats.includes(filter));
  const count = (id: Category | 'all') => (id === 'all' ? projects.length : projects.filter((p) => p.cats.includes(id)).length);

  return (
    <main id="main" tabIndex={-1} className="page">
      <Section id="work" tag="projects" title={['Things I have built', 'Was ich gebaut habe']}>
        <p className="intro">{t(['From production systems to university prototypes. Each case study says what I did and how far it got.', 'Von Produktivsystemen bis zu Hochschul-Prototypen. Jede Fallstudie sagt, was ich gemacht habe und wie weit es kam.'])}</p>
        <div className="legend">
          <span className="pill is-live"><b />{t(['In production', 'Produktiv'])}</span>
          <span className="pill is-progress"><b />{t(['In progress', 'In Arbeit'])}</span>
          <span className="pill is-done"><b />{t(['Completed', 'Abgeschlossen'])}</span>
          <span className="pill is-proto"><b />{t(['Prototype', 'Prototyp'])}</span>
        </div>
        <div className="filters" role="group" aria-label={t(['Filter projects', 'Projekte filtern'])}>
          {categories.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {t(c.name)} <span className="count">{count(c.id)}</span>
            </button>
          ))}
        </div>
        <div className="bento">
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <motion.div key={project.id} layout className={project.featured ? 'wide' : ''} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}>
                <ProjectCard project={project} large={project.featured} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Section>
    </main>
  );
}
