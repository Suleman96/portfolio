import { Arrow } from './Icon';
import { motion } from 'motion/react';
import { links, now, roles } from '../data';
import { useT } from '../lang';
import { href } from '../router';
import { Network } from './Network';
import { Portrait3D } from './Portrait3D';
import { Tilt } from './Tilt';

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6 } });

export function Hero() {
  const t = useT();
  return (
    <header className="hero">
      <Network />
      <div className="wrap hero-grid">
        <div>
          <motion.p className="status" {...rise(0)}><b />{t(['Based in Berlin', 'In Berlin'])}</motion.p>
          <motion.h1 {...rise(0.1)}>Muhammad<br /><span className="gradient">Suleman</span></motion.h1>
          <motion.div {...rise(0.2)}>
            <p className="role">{t(roles[0])}</p>
            <ul className="disciplines" aria-label={t(['Other roles', 'Weitere Rollen'])}>{roles.slice(1).map((r, i) => <li key={i}>{t(r)}</li>)}</ul>
          </motion.div>
          <motion.p className="lead" {...rise(0.3)}>{t(['I turn manual work into reliable software: document pipelines, integrations, websites and applied AI, backed by an engineering mindset.', 'Ich mache aus Handarbeit verlässliche Software: Dokumentenpipelines, Integrationen, Websites und angewandte KI, mit Ingenieursdenken.'])}</motion.p>
          <motion.div className="actions" {...rise(0.4)}>
            <a className="btn primary" href={href.work}>{t(['See my projects', 'Projekte ansehen'])}</a>
            <a className="btn" href={href.about}>{t(['My background', 'Mein Werdegang'])}</a>
            <a className="btn icon-btn" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow out /></a>
            <a className="btn icon-btn" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow out /></a>
          </motion.div>
        </div>
        <motion.div className="portrait-wrap" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
          <div className="frame-marks">
            <Tilt className="portrait" strength={6}>
              <Portrait3D src="./images/portrait.webp" depth="./images/portrait-depth.webp" alt="Muhammad Suleman" />
              <span className="scan" aria-hidden="true" />
            </Tilt>
          </div>
          <p className="portrait-meta" aria-hidden="true"><span><b>Fig. 01</b> · {t(['Depth relief', 'Tiefenrelief'])}</span><span>{t(['Interactive', 'Interaktiv'])}</span></p>
        </motion.div>
      </div>
      <motion.ul className="wrap now" {...rise(0.6)} aria-label={t(['Right now', 'Aktuell'])}>
        {now.map((item, i) => (
          <li key={i}>
            <span className="tag">{t(item.label)}</span>
            {item.to ? <a href={href.project(item.to)}>{t(item.text)} <Arrow /></a> : <span>{t(item.text)}</span>}
          </li>
        ))}
      </motion.ul>
    </header>
  );
}
