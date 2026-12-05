import { Arrow } from './components/Icon';
import { motion, MotionConfig, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { Section } from './components/Section';
import { links, tr, type Lang } from './data';
import { LangContext } from './lang';
import { About } from './pages/About';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { Work } from './pages/Work';
import { href, useRoute } from './router';

const TITLE = 'Muhammad Suleman | AI Automation & Integration Engineer';
type Theme = 'dark' | 'light';
type Pair = [string, string];

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Contact({ lang }: { lang: Lang }) {
  const t = (x: Pair) => tr(x, lang);
  return (
    <Section id="contact" tag="contact" title={['Get in touch', 'Kontakt aufnehmen']}>
      <div className="panel contact frame-marks">
        <h3>{t(['Have a process that should run itself?', 'Ein Prozess, der von selbst laufen sollte?'])}</h3>
        <p>{t(['The best way to reach me is a message on LinkedIn. You can also browse my code on GitHub or send an email.', 'Am besten erreichen Sie mich per Nachricht auf LinkedIn. Meinen Code finden Sie auf GitHub, und eine E-Mail geht natürlich auch.'])}</p>
        <div className="actions">
          <a className="btn primary" href={links.linkedin} {...external}>{t(['Message me on LinkedIn', 'Auf LinkedIn schreiben'])} <Arrow out /></a>
          <a className="btn" href={links.github} {...external}>GitHub <Arrow out /></a>
          <a className="btn" href={`mailto:${links.email}`}>{t(['Email', 'E-Mail'])}</a>
        </div>
      </div>
    </Section>
  );
}

function Footer({ lang, nav }: { lang: Lang; nav: [string, string, Pair][] }) {
  const t = (x: Pair) => tr(x, lang);
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <a className="footer-brand" href={href.home}>Muhammad Suleman<span>.</span></a>
          <p>{t(['AI automation and integration engineer in Berlin, with a background in mechanical and 3D product design.', 'Ingenieur für KI-Automatisierung und Integration in Berlin, mit Hintergrund in Maschinenbau und 3D-Produktdesign.'])}</p>
        </div>
        <nav aria-label={t(['Footer', 'Fußzeile'])}>
          <h4>{t(['Pages', 'Seiten'])}</h4>
          <ul>{nav.map(([id, link, label]) => <li key={id}><a href={link}>{t(label)}</a></li>)}</ul>
        </nav>
        <div>
          <h4>{t(['Connect', 'Vernetzen'])}</h4>
          <ul>
            <li><a href={links.linkedin} {...external}>LinkedIn <Arrow out /></a></li>
            <li><a href={links.github} {...external}>GitHub <Arrow out /></a></li>
            <li><a href={`mailto:${links.email}`}>{t(['Email', 'E-Mail'])}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Muhammad Suleman</span>
        <span>{t(['Built with React and TypeScript', 'Gebaut mit React und TypeScript'])}</span>
      </div>
    </footer>
  );
}

const Sun = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
const Moon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;

export function App() {
  const route = useRoute();
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('language') === 'de' ? 'de' : 'en'));
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
  }, [lang]);

  useEffect(() => {
    if (theme === 'light') document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
  }, [theme]);

  const switchTheme = (next: Theme) => {
    localStorage.setItem('theme', next); // only an explicit choice is remembered
    setTheme(next);
  };

  useEffect(() => {
    if (route.page !== 'project') document.title = TITLE;
  }, [route]);

  useEffect(() => {
    const glow = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    addEventListener('pointermove', glow);
    return () => removeEventListener('pointermove', glow);
  }, []);

  const section = route.page === 'project' ? 'work' : route.page;
  const nav: [string, string, Pair][] = [
    ['home', href.home, ['Home', 'Start']],
    ['work', href.work, ['Projects', 'Projekte']],
    ['about', href.about, ['About', 'Über mich']],
  ];
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const themeLabel = tr(nextTheme === 'light' ? ['Switch to light theme', 'Helles Design'] : ['Switch to dark theme', 'Dunkles Design'], lang);

  return (
    <LangContext.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); document.getElementById('main')?.scrollIntoView(); }}>
          {tr(['Skip to content', 'Zum Inhalt springen'], lang)}
        </a>
        <div className="glow" aria-hidden="true" />
        <motion.div className="scrollbar" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
        <nav className="bar" aria-label={tr(['Main', 'Hauptmenü'], lang)}>
          <a className="brand" href={href.home} aria-label={tr(['Muhammad Suleman, home', 'Muhammad Suleman, Startseite'], lang)}>MS<span>_</span></a>
          <div className="nav-links">
            {nav.map(([id, link, label]) => <a key={id} href={link} aria-current={section === id ? 'page' : undefined}>{tr(label, lang)}</a>)}
            <button type="button" className="nav-contact" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>{tr(['Contact', 'Kontakt'], lang)}</button>
          </div>
          <div className="nav-tools">
            <button type="button" className="theme-btn" onClick={() => switchTheme(nextTheme)} aria-label={themeLabel} title={themeLabel}>{theme === 'dark' ? <Sun /> : <Moon />}</button>
            <button type="button" className="chip lang-btn" onClick={() => setLang(lang === 'en' ? 'de' : 'en')} aria-label={lang === 'en' ? 'Auf Deutsch wechseln' : 'Switch to English'}>{lang === 'en' ? 'DE' : 'EN'}</button>
          </div>
        </nav>
        <div key={route.page === 'project' ? route.id : route.page}>
          {route.page === 'home' && <Home />}
          {route.page === 'work' && <Work />}
          {route.page === 'about' && <About />}
          {route.page === 'project' && <ProjectPage id={route.id} />}
        </div>
        <Contact lang={lang} />
        <Footer lang={lang} nav={nav} />
      </MotionConfig>
    </LangContext.Provider>
  );
}
