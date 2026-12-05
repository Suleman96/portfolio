import { useEffect, useRef, useState } from 'react';

/**
 * The portrait as a 2.5D scene. A depth map, estimated locally with Depth Anything V2,
 * shifts each pixel by its distance from the camera as the pointer moves, so the face
 * turns in 3D, and a light that follows the pointer shades it using normals from the same map. Falls back to the plain photo without WebGL or with reduced motion.
 */
const VERTEX = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `precision mediump float;
uniform sampler2D photo; uniform sampler2D depth; uniform vec2 look; uniform vec2 texel; varying vec2 uv;
void main() {
  // Three refinement steps: sample the depth where the shifted ray lands, not where it started.
  vec2 at = uv;
  for (int i = 0; i < 3; i++) {
    float d = texture2D(depth, at).r;
    at = uv + look * (d - .42) * .065;
  }
  vec4 color = texture2D(photo, at);
  // Surface normal from the depth map's slope, lit by a key light that follows the pointer.
  float dx = texture2D(depth, at + vec2(texel.x * 2., 0.)).r - texture2D(depth, at - vec2(texel.x * 2., 0.)).r;
  float dy = texture2D(depth, at + vec2(0., texel.y * 2.)).r - texture2D(depth, at - vec2(0., texel.y * 2.)).r;
  vec3 normal = normalize(vec3(-dx * 6., dy * 6., 1.));
  vec3 light = normalize(vec3(look.x * .9, -look.y * .9, 1.));
  float shade = .86 + .26 * max(dot(normal, light), 0.) - .12 * (1. - normal.z);
  gl_FragColor = vec4(color.rgb * shade, color.a);
}`;

function load(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function Portrait3D({ src, depth, alt }: { src: string; depth: string; alt: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gl = el.getContext('webgl', { premultipliedAlpha: true, alpha: true });
    if (!gl) return;

    let frame = 0, visible = true, cancelled = false;
    const target = { x: 0, y: 0 }, look = { x: 0, y: 0 };
    let pointerSeen = 0;

    const shader = (type: number, code: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const lookAt = gl.getUniformLocation(program, 'look');
    const texelAt = gl.getUniformLocation(program, 'texel');

    const texture = (img: HTMLImageElement, unit: number, name: string) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
      gl.uniform1i(gl.getUniformLocation(program, name), unit);
    };

    const draw = (time: number) => {
      // Without a recent pointer (touch screens, idle), sway gently on its own.
      if (time - pointerSeen > 2500) {
        target.x = Math.sin(time / 1900) * 0.6;
        target.y = Math.sin(time / 2700) * 0.25;
      }
      look.x += (target.x - look.x) * 0.08;
      look.y += (target.y - look.y) * 0.08;
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(lookAt, look.x, look.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (innerWidth / 2)));
      target.y = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (innerHeight / 2)));
      pointerSeen = performance.now();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !cancelled) frame = requestAnimationFrame(draw);
    });

    Promise.all([load(src), load(depth)]).then(([photo, map]) => {
      if (cancelled) return;
      el.width = photo.naturalWidth;
      el.height = photo.naturalHeight;
      texture(photo, 0, 'photo');
      texture(map, 1, 'depth');
      gl.uniform2f(texelAt, 1 / map.naturalWidth, 1 / map.naturalHeight);
      setReady(true);
      observer.observe(el);
      addEventListener('pointermove', move);
    }).catch(() => { /* keep the plain photo */ });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('pointermove', move);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [src, depth]);

  return (
    <div className={`portrait-3d ${ready ? 'is-ready' : ''}`}>
      <img src={src} alt={alt} width="900" height="1050" fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
