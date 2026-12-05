import { Arrow } from './Icon';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { useContext, useEffect, useRef, useState } from 'react';
import { metrics, type Metric } from '../data';
import { LangContext, useT } from '../lang';
import { href } from '../router';
import { Section } from './Section';
import { Tilt } from './Tilt';

function Counter({ metric }: { metric: Metric }) {
  const t = useT();
  const lang = useContext(LangContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(metric.from ?? 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(metric.to);
      return;
    }
    const controls = animate(metric.from ?? 0, metric.to, { duration: 1.6, onUpdate: setValue });
    return () => controls.stop();
  }, [inView, metric, reduced]);

  const digits = metric.decimals ?? 0;
  const shown = value.toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return (
    <span ref={ref} className="number">
      <small>{metric.prefix ? t(metric.prefix) : ' '}</small>
      {shown}
      {metric.suffix && t(metric.suffix)}
    </span>
  );
}

export function Metrics() {
  const t = useT();
  return (
    <Section id="impact" tag="impact" title={['Measured results', 'Messbare Ergebnisse']}>
      <div className="metrics">
        {metrics.map((metric) => (
          <Tilt key={`${metric.where}-${metric.to}`} className="panel metric">
            <Counter metric={metric} />
            <p>{t(metric.label)}</p>
            {metric.project
              ? <a className="where stretch" href={href.project(metric.project)}>{metric.where} <Arrow /></a>
              : <span className="where">{metric.where}</span>}
          </Tilt>
        ))}
      </div>
    </Section>
  );
}
