import { Arrow, Glyph } from './Icon';
import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { projects, type Job } from '../data';
import { useT } from '../lang';
import { href } from '../router';
import { Tilt } from './Tilt';

export function Timeline({ items }: { items: Job[] }) {
  const t = useT();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <ol ref={ref} className="timeline">
      <motion.li className="progress" style={{ scaleY }} aria-hidden="true" />
      {items.map((job, i) => (
        <motion.li key={i} className={`entry ${job.now ? 'current' : ''}`} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Tilt className="panel job" strength={2}>
            <div className="job-head">
              <p className="tag">{t(job.date)}</p>
              {job.now && <span className="pill is-live"><b aria-hidden="true" />{t(['Current', 'Aktuell'])}</span>}
            </div>
            <h3>{t(job.title)}</h3>
            <p className="org">{job.org} <span>· {job.place}</span></p>
            <p>{t(job.text)}</p>
            {(job.projects || job.link) && (
              <div className="job-links">
                {job.projects?.map((id) => {
                  const project = projects.find((p) => p.id === id)!;
                  return <a key={id} className="chip" href={href.project(id)}><Glyph glyph={project.icon} size={14} /> {t(project.title)}</a>;
                })}
                {job.link && <a className="chip" href={job.link.url} target="_blank" rel="noopener noreferrer">GitHub: {t(job.link.label)} <Arrow out /></a>}
              </div>
            )}
          </Tilt>
        </motion.li>
      ))}
    </ol>
  );
}
