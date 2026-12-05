import { motion } from 'motion/react';
import type { Text } from '../data';
import { useT } from '../lang';

/** One real case from the Befund test set, followed hop by hop through the graph. */
const path: { kind: string; label: Text; value: Text }[] = [
  { kind: 'event', label: ['Price change', 'Preisänderung'], value: ['14 Sep 2018, +14.6%', '14.09.2018, +14,6 %'] },
  { kind: 'order', label: ['Order item', 'Bestellposition'], value: '133,811 EUR' },
  { kind: 'order', label: ['Supplier', 'Lieferant'], value: ['Framework contract', 'Rahmenvertrag'] },
  { kind: 'rule', label: ['Contract clause §4', 'Vertragsklausel §4'], value: ['30 days\' notice, 3% tolerance', '30 Tage Frist, 3 % Toleranz'] },
  { kind: 'doc', label: ['Supplier email', 'Lieferanten-Mail'], value: ['Announced 11 Sep, effective 14 Sep', 'Angekündigt 11.09., gültig ab 14.09.'] },
];

const outcomes: { kind: string; label: Text; n: number }[] = [
  { kind: 'ok', label: ['Documented', 'Dokumentiert'], n: 79 },
  { kind: 'bad', label: ['Suspected violation', 'Verstoßverdächtig'], n: 34 },
  { kind: 'warn', label: ['Unexplained', 'Ungeklärt'], n: 44 },
  { kind: 'none', label: ['Not assessable (no contract)', 'Nicht bewertbar (kein Vertrag)'], n: 162 },
];
const total = outcomes.reduce((sum, o) => sum + o.n, 0);

export function ProqVisual() {
  const t = useT();
  return (
    <section className="panel visual" aria-labelledby="proq-visual">
      <p className="tag">{t(['How one case is checked', 'Wie ein Fall geprüft wird'])}</p>
      <h2 id="proq-visual">{t(['One order, followed through the graph', 'Eine Bestellung, durch den Graphen verfolgt'])}</h2>
      <ol className="hops">
        {path.map((hop, i) => (
          <motion.li key={i} className={`hop is-${hop.kind}`} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
            <span className="hop-label">{t(hop.label)}</span>
            <b>{t(hop.value)}</b>
          </motion.li>
        ))}
        <motion.li className="hop verdict" initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: path.length * 0.12 + 0.1 }}>
          <span className="hop-label">{t(['Verdict', 'Ergebnis'])}</span>
          <b>{t(['3 days given, 30 required: suspected violation', '3 Tage gegeben, 30 verlangt: verstoßverdächtig'])}</b>
        </motion.li>
      </ol>

      <h3 className="outcome-title">{t([`All ${total} test cases`, `Alle ${total} Testfälle`])}</h3>
      <div className="outcome-bar" role="img" aria-label={outcomes.map((o) => `${t(o.label)}: ${o.n}`).join(', ')}>
        {outcomes.map((o) => (
          <motion.span key={o.kind} className={`is-${o.kind}`} initial={{ width: 0 }} whileInView={{ width: `${(o.n / total) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
        ))}
      </div>
      <ul className="outcome-legend">
        {outcomes.map((o) => <li key={o.kind}><i className={`is-${o.kind}`} aria-hidden="true" /><b>{o.n}</b> {t(o.label)}</li>)}
      </ul>
      <p className="visual-note">{t(['Every case matched the answer written down in advance: 319 of 319.', 'Jeder Fall entsprach der vorab festgelegten Antwort: 319 von 319.'])}</p>
    </section>
  );
}
