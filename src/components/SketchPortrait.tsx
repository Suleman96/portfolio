import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { useT } from '../lang';

const PHOTO = './images/about-photo.webp';
const LINES = './images/about-sketch.webp';
// Set inline so the URL resolves against the page, not the bundled stylesheet.
const mask = (src: string): CSSProperties => ({ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` });

/**
 * A 2D line drawing of the photo (both made locally from one picture). An inspection lens
 * follows the pointer and develops the real photo underneath; a click, tap or Enter shows it whole.
 * The drawing's paper and ink come from theme variables, so it adapts to dark and light.
 */
export function SketchPortrait() {
  const t = useT();
  const box = useRef<HTMLButtonElement>(null);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    const r = box.current!.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  const style = {
    '--lx': lens ? `${lens.x}px` : '50%',
    '--ly': lens ? `${lens.y}px` : '40%',
  } as CSSProperties;

  return (
    <figure className="sketch-wrap">
      <div className="frame-marks">
        <button
          ref={box}
          type="button"
          className={`sketch ${lens ? 'has-lens' : ''} ${open ? 'is-open' : ''}`}
          style={style}
          onPointerMove={move}
          onPointerLeave={() => setLens(null)}
          onClick={() => setOpen((v) => !v)}
          aria-pressed={open}
          aria-label={open ? t(['Show the drawing', 'Zeichnung zeigen']) : t(['Show the photo', 'Foto zeigen'])}
        >
          <span className="sketch-paper" style={mask(PHOTO)} aria-hidden="true" />
          <span className="sketch-ink" style={mask(LINES)} aria-hidden="true" />
          <img className="sketch-photo" src={PHOTO} alt="Muhammad Suleman" width="600" height="700" loading="lazy" decoding="async" />
          <span className="sketch-lens" aria-hidden="true" />
        </button>
      </div>
      <figcaption className="portrait-meta">
        <span><b>Fig. 02</b> · {t(['Line drawing', 'Strichzeichnung'])}</span>
        <span className="hint-hover">{t(['Hover to develop', 'Zum Entwickeln überfahren'])}</span>
        <span className="hint-tap">{t(['Tap for the photo', 'Für das Foto tippen'])}</span>
      </figcaption>
    </figure>
  );
}
