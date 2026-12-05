import { Check } from 'lucide-react';
import { Arrow, Glyph } from '../components/Icon';
import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { Tilt } from '../components/Tilt';
import { Timeline } from '../components/Timeline';
import { awards, certificates, education, interests, jobs, languages, links, skills } from '../data';
import { useT } from '../lang';
import { href } from '../router';

export function About() {
  const t = useT();
  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="wrap about-head">
        <div>
          <p className="tag">{'// about'}</p>
          <h1 className="page-title">{t(['From 3D product design to AI automation', 'Vom 3D-Produktdesign zur KI-Automatisierung'])}</h1>
          <p className="lead">{t(['I am a mechanical engineer and 3D product designer. As a technical designer in research, I took products from customer requirements through CAD, simulation and prototypes to delivery. I then moved to Germany for a Master\'s in Artificial Intelligence, and today I build software that takes manual work out of real business processes.', 'Ich bin Maschinenbauingenieur und 3D-Produktdesigner. Als technischer Konstrukteur in der Forschung habe ich Produkte von den Kundenanforderungen über CAD, Simulation und Prototypen bis zur Lieferung entwickelt. Danach kam ich für einen Master in Künstlicher Intelligenz nach Deutschland, und heute baue ich Software, die Handarbeit aus echten Geschäftsprozessen herausnimmt.'])}</p>
          <p className="lead about-more">{t(['The engineering habits stayed with me: measure first, test properly and document everything so others can take over.', 'Die Ingenieursgewohnheiten sind geblieben: erst messen, sauber testen und alles so dokumentieren, dass andere übernehmen können.'])}</p>
          <div className="actions">
            <a className="btn primary" href={links.linkedin} target="_blank" rel="noopener noreferrer">{t(['Connect on LinkedIn', 'Auf LinkedIn vernetzen'])} <Arrow out /></a>
            <a className="btn" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow out /></a>
          </div>
        </div>
        <img className="about-photo" src="./images/portrait.webp" alt="" width="900" height="1050" loading="lazy" />
      </div>

      <Section id="experience" tag="experience" title={['The journey so far', 'Mein Weg bisher']}>
        <Timeline items={jobs} />
      </Section>

      <Section id="skills" tag="stack" title={['Skills and tools', 'Kenntnisse und Werkzeuge']}>
        <div className="grid">
          {skills.map((group, i) => (
            <Tilt key={i} className="panel skill">
              <h3><span className="group-icon"><Glyph glyph={group.icon} size={18} /></span> {t(group.name)}</h3>
              <ul className="tags big">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </Tilt>
          ))}
        </div>
      </Section>

      <Section id="education" tag="education" title={['Education', 'Ausbildung']}>
        <div className="edu">
          {education.map((e, i) => (
            <Tilt key={i} className="panel degree">
              <div className="degree-head">
                <span className="years">{e.years}</span>
                {e.grades.map((g) => <span key={g.value} className="grade"><b>{g.value}</b>{t(g.label)}</span>)}
              </div>
              <h3>{t(e.degree)}</h3>
              <p className="org">{e.school} · {t(e.place)}</p>
              <ul className="points">{e.lines.map((l, j) => <li key={j}>{t(l)}</li>)}</ul>
              {e.project && <a className="chip" href={href.project(e.project)}>{t(['Read the thesis case study', 'Fallstudie zur Masterarbeit'])} <Arrow /></a>}
            </Tilt>
          ))}
        </div>
      </Section>

      <Section id="certificates" tag="certificates" title={['Courses and certificates', 'Kurse und Zertifikate']}>
        <div className="certs">
          {certificates.map((c) => (
            <Tilt key={c.issuer} className="panel cert">
              <div className="cert-head"><span className="issuer">{c.issuer}</span><span className="tag">{c.year ? `${c.year} · ` : ''}{c.items.length}</span></div>
              <ul>{c.items.map((item) => <li key={item}><Check size={14} strokeWidth={2.4} aria-hidden="true" />{item}</li>)}</ul>
            </Tilt>
          ))}
        </div>
      </Section>

      <Section id="awards" tag="recognition" title={['Awards and roles', 'Auszeichnungen und Ämter']}>
        <ol className="awards">
          {awards.map((a, i) => (
            <motion.li key={i} className="panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <span className="award-year">{a.year}</span>
              <h3>{t(a.title)}</h3>
              <p>{t(a.text)}</p>
            </motion.li>
          ))}
        </ol>
      </Section>

      <Section id="languages" tag="languages" title={['Languages and interests', 'Sprachen und Interessen']}>
        <div className="grid two">
          <div className="panel">
            <ul className="langs">
              {languages.map((l, i) => (
                <li key={i}>
                  <div><b>{t(l.name)}</b><span>{t(l.level)}</span></div>
                  <span className="meter"><motion.i initial={{ width: 0 }} whileInView={{ width: `${l.value}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.1 }} /></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel outside">
            <figure>
              <img src="./images/berlin.webp" alt={t(['Muhammad Suleman on the steps of the Reichstag building in Berlin', 'Muhammad Suleman auf den Stufen des Reichstagsgebäudes in Berlin'])} width="640" height="640" loading="lazy" />
              <figcaption>{t(['Berlin, my home base', 'Berlin, mein Zuhause'])}</figcaption>
            </figure>
            <div>
              <h3>{t(['Outside work', 'Außerhalb der Arbeit'])}</h3>
              <ul className="tags big">{interests.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
