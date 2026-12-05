import { useEffect, useRef } from 'react';

type Point = { x: number; y: number };

/** Animated node network with data pulses; nodes connect to the pointer. */
export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -999, y: -999 };
    let nodes: (Point & { vx: number; vy: number })[] = [];
    let width = 0, height = 0, frame = 0, visible = true;
    const colors = { line: '', pulse: '', node: '' };
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      colors.line = css.getPropertyValue('--c1').trim();
      colors.pulse = `rgb(${css.getPropertyValue('--c2').trim()})`;
      colors.node = `rgba(${css.getPropertyValue('--node').trim()},.7)`;
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(90, Math.floor((width * height) / 14000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const line = (a: Point, b: Point, alpha: number) => {
      ctx.strokeStyle = `rgba(${colors.line},${alpha})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((node, i) => {
        if (!still) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance > 130) continue;
          line(node, other, 0.22 * (1 - distance / 130));
          if ((i + j) % 17 === 0) {
            const p = (time / 2200 + i * 0.13) % 1;
            ctx.fillStyle = colors.pulse;
            ctx.fillRect(node.x + (other.x - node.x) * p - 1.5, node.y + (other.y - node.y) * p - 1.5, 3, 3);
          }
        }
        const toPointer = Math.hypot(node.x - pointer.x, node.y - pointer.y);
        if (toPointer < 180) line(node, pointer, 0.6 * (1 - toPointer / 180));
        ctx.fillStyle = colors.node;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const onResize = () => { resize(); restart(); };
    const themeWatch = new MutationObserver(() => { readColors(); restart(); });

    readColors();
    resize();
    observer.observe(canvas);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    addEventListener('resize', onResize);
    if (!still) addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeWatch.disconnect();
      removeEventListener('resize', onResize);
      removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} className="network" aria-hidden="true" />;
}
