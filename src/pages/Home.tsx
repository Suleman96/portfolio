import { Arrow } from '../components/Icon';
import { Hero } from '../components/Hero';
import { Metrics } from '../components/Metrics';
import { Pipeline } from '../components/Pipeline';
import { ProjectCard } from '../components/ProjectCard';
import { Section } from '../components/Section';
import { Timeline } from '../components/Timeline';
import { jobs, projects } from '../data';
import { useT } from '../lang';
import { href } from '../router';

export function Home() {
  const t = useT();
  return (
    <>
      <Hero />
      <main id="main" tabIndex={-1}>
        <Metrics />
        <Section id="featured" tag="featured-work" title={['Featured work', 'Ausgewählte Arbeiten']}>
          <div className="featured">
            {projects.filter((p) => p.featured).map((p) => <ProjectCard key={p.id} project={p} large />)}
          </div>
          <a className="btn more-btn" href={href.work}>{`${t(['All projects', 'Alle Projekte'])} (${projects.length})`} <Arrow /></a>
        </Section>
        <Pipeline />
        <Section id="journey" tag="now" title={['Where I work now', 'Wo ich gerade arbeite']}>
          <Timeline items={jobs.filter((j) => j.now)} />
          <a className="btn more-btn" href={href.about}>{t(['Full journey, skills and education', 'Ganzer Werdegang, Kenntnisse und Ausbildung'])} <Arrow /></a>
        </Section>
      </main>
    </>
  );
}
