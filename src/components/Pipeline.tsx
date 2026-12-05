import { Arrow } from './Icon';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Text } from '../data';
import { useT } from '../lang';
import { href } from '../router';
import { Section } from './Section';

const STEP_MS = 4000;

// Sample data only: Max Mustermann is the standard German placeholder name.
const stages: { name: Text; detail: Text; demo: (t: (x: Text) => string) => ReactNode }[] = [
  {
    name: ['Intake', 'Eingang'],
    detail: ['Documents arrive by upload, email (through n8n), pasted text or manual entry. Photos, scans, PDFs and Word files are all accepted.', 'Dokumente kommen per Upload, E-Mail (über n8n), eingefügtem Text oder manueller Eingabe. Fotos, Scans, PDFs und Word-Dateien werden akzeptiert.'],
    demo: (t) => <ul className="demo-list"><li>✉ {t(['email_attachment.pdf', 'email_anhang.pdf'])}</li><li>▣ passport_scan.jpg</li><li>⌨ {t(['pasted text: new employee', 'eingefügter Text: neuer Mitarbeiter'])}</li></ul>,
  },
  {
    name: 'OCR',
    detail: ['In automatic mode, two local OCR engines read the same page and a scorer keeps the better text. Mistral OCR in the cloud is the alternative for hard documents.', 'Im Automatikmodus lesen zwei lokale OCR-Engines dieselbe Seite, ein Bewertungsschritt behält den besseren Text. Mistral OCR in der Cloud ist die Alternative für schwierige Dokumente.'],
    demo: (t) => <ul className="demo-list"><li>Tesseract <span className="score"><i style={{ width: '64%' }} /></span> 0.64</li><li>RapidOCR <span className="score"><i style={{ width: '91%' }} /></span> 0.91 ✓</li><li className="muted">{t(['Mistral OCR: cloud option', 'Mistral OCR: Cloud-Option'])}</li></ul>,
  },
  {
    name: ['Extraction', 'Extraktion'],
    detail: ['A language model, in the cloud or fully local, turns the text into about 30 fields, each rated high, medium or low confidence, or not found.', 'Ein Sprachmodell, in der Cloud oder komplett lokal, macht aus dem Text rund 30 Felder, jedes mit hoher, mittlerer oder niedriger Konfidenz oder als nicht gefunden.'],
    demo: () => <pre className="demo-code">{'{\n  "name": "Max Mustermann",\n  "birth_date": "1990-04-12",\n  "iban": "DE89 •••• •••• 3000",\n  "confidence": "high"\n}'}</pre>,
  },
  {
    name: ['Validation', 'Prüfung'],
    detail: ['Fixed rules check checksums, formats and consistency, and key numbers must appear in the source text. Invalid values are held back and flagged for HR.', 'Feste Regeln prüfen Prüfsummen, Formate und Konsistenz, und wichtige Nummern müssen im Quelltext stehen. Ungültige Werte werden zurückgehalten und für HR markiert.'],
    demo: (t) => <ul className="demo-list"><li className="ok">✓ {t(['IBAN checksum valid', 'IBAN-Prüfsumme gültig'])}</li><li className="ok">✓ {t(['Date of birth matches social security number', 'Geburtsdatum passt zur Sozialversicherungsnummer'])}</li><li className="warn">⚠ {t(['ID number not found in source: flagged', 'Ausweisnummer nicht in der Quelle: markiert'])}</li></ul>,
  },
  {
    name: ['Human review', 'Freigabe'],
    detail: ['HR sees every record with its warnings and approves it. Nothing reaches Ordio without a person signing it off.', 'HR sieht jeden Datensatz mit seinen Warnungen und gibt ihn frei. Ohne Freigabe gelangt nichts zu Ordio.'],
    demo: (t) => <div className="demo-review"><span>Max Mustermann</span><span className="warn">1 {t(['warning', 'Warnung'])}</span><b>✓ {t(['Approved by HR', 'Von HR freigegeben'])}</b></div>,
  },
  {
    name: ['Delivery', 'Übergabe'],
    detail: ['The contract is generated from the right city template, and the employee is created in Ordio, the HR platform, through its API.', 'Der Vertrag entsteht aus der passenden Stadtvorlage, und der Mitarbeiter wird per API in Ordio, der HR-Plattform, angelegt.'],
    demo: (t) => <ul className="demo-list"><li className="ok">✓ {t(['contract.pdf generated', 'vertrag.pdf erstellt'])}</li><li className="ok">✓ {t(['Employee created in Ordio', 'Mitarbeiter in Ordio angelegt'])}</li><li>⏱ {t(['about 5 minutes instead of 40', 'ca. 5 statt 40 Minuten'])}</li></ul>,
  },
];

/** Interactive tour of the HR pipeline. It advances on its own until the visitor picks a step. */
export function Pipeline() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const running = auto && inView && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % stages.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, active]);

  const pick = (index: number) => { setActive(index); setAuto(false); };

  return (
    <Section id="pipeline" tag="how-it-works" title={['How a scanned document becomes payroll data', 'Wie aus einem Scan Lohndaten werden']}>
      <p className="intro">{t(['A step-by-step look inside the HR automation I built. Pick any step.', 'Ein Blick Schritt für Schritt in die von mir gebaute HR-Automatisierung. Wählen Sie einen Schritt.'])}</p>
      <div ref={ref} className="panel pipeline">
        <ol>
          {stages.map((stage, i) => (
            <li key={i} className={i === active ? 'on' : i < active ? 'done' : ''}>
              <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => pick(i)}>
                <span>{i + 1}</span>{t(stage.name)}
              </button>
              {i === active && running && <i key={active} className="timer" style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait">
          <motion.div key={active} className="stage-body" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <div>
              <p className="tag">{t(['Step', 'Schritt'])} {active + 1} / {stages.length}</p>
              <h3>{t(stages[active].name)}</h3>
              <p>{t(stages[active].detail)}</p>
            </div>
            <div className="demo" aria-label={t(['Example with sample data', 'Beispiel mit Musterdaten'])}>
              <span className="demo-label">{t(['sample data', 'Musterdaten'])}</span>
              {stages[active].demo(t)}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="pipeline-foot">
          <div className="steppers">
            <button type="button" className="chip" onClick={() => pick((active + stages.length - 1) % stages.length)} aria-label={t(['Previous step', 'Vorheriger Schritt'])}>←</button>
            <button type="button" className="chip" onClick={() => pick((active + 1) % stages.length)} aria-label={t(['Next step', 'Nächster Schritt'])}><Arrow /></button>
            {!reduced && (
              <button type="button" className="chip" aria-pressed={auto} onClick={() => setAuto(!auto)}>
                {auto ? t(['Auto-play on', 'Automatisch: an']) : t(['Auto-play off', 'Automatisch: aus'])}
              </button>
            )}
          </div>
          <a className="link" href={href.project('hr')}>{t(['Full case study', 'Ganze Fallstudie'])} <Arrow /></a>
        </div>
      </div>
    </Section>
  );
}
