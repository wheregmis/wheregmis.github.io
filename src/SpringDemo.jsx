import { useEffect, useRef, useState } from 'react';

// A small spring simulation in the spirit of dioxus-motion: pick a spring,
// click or drag in the stage, and the dot is carried to the new target.
const presets = {
  Gentle: { stiffness: 90, damping: 16 },
  Snappy: { stiffness: 260, damping: 26 },
  Bouncy: { stiffness: 320, damping: 9 },
};

export default function SpringDemo() {
  const stage = useRef(null);
  const dot = useRef(null);
  const state = useRef({ x: 0.5, y: 0.5, vx: 0, vy: 0, tx: 0.5, ty: 0.5, frame: 0, last: 0 });
  const [preset, setPreset] = useState('Bouncy');
  const spring = useRef(presets.Bouncy);
  spring.current = presets[preset];

  const paint = () => {
    const s = state.current;
    if (dot.current) { dot.current.style.left = `${s.x * 100}%`; dot.current.style.top = `${s.y * 100}%`; }
  };

  const step = time => {
    const s = state.current;
    const dt = Math.min((time - s.last) / 1000, 1 / 30);
    s.last = time;
    const { stiffness, damping } = spring.current;
    // Sub-step for stability with stiff springs.
    for (let i = 0; i < 4; i += 1) {
      const h = dt / 4;
      s.vx += (stiffness * (s.tx - s.x) - damping * s.vx) * h;
      s.vy += (stiffness * (s.ty - s.y) - damping * s.vy) * h;
      s.x += s.vx * h;
      s.y += s.vy * h;
    }
    paint();
    const resting = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) < 0.0005 && Math.abs(s.vx) + Math.abs(s.vy) < 0.001;
    if (resting) { s.x = s.tx; s.y = s.ty; s.frame = 0; paint(); return; }
    s.frame = requestAnimationFrame(step);
  };

  const moveTo = (tx, ty) => {
    const s = state.current;
    s.tx = Math.min(0.94, Math.max(0.06, tx));
    s.ty = Math.min(0.88, Math.max(0.12, ty));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      s.x = s.tx; s.y = s.ty; s.vx = 0; s.vy = 0; paint();
      return;
    }
    if (!s.frame) { s.last = performance.now(); s.frame = requestAnimationFrame(step); }
  };

  const onPointer = event => {
    if (event.type === 'pointermove' && event.buttons === 0 && event.pointerType !== 'mouse') return;
    const box = stage.current.getBoundingClientRect();
    moveTo((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  };

  const onKey = event => {
    const moves = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.16], ArrowDown: [0, 0.16] };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    moveTo(state.current.tx + move[0], state.current.ty + move[1]);
  };

  useEffect(() => {
    paint();
    // A first nudge so the spring is visibly alive when the card scrolls in.
    const timer = setTimeout(() => moveTo(0.72, 0.4), 600);
    return () => { clearTimeout(timer); cancelAnimationFrame(state.current.frame); state.current.frame = 0; };
  }, []);

  return <div className="spring">
    <div className="spring-bar">
      <small>SPRING PLAYGROUND</small>
      <div role="group" aria-label="Spring preset">{Object.keys(presets).map(name => <button key={name} type="button" aria-pressed={preset === name} onClick={() => setPreset(name)}>{name}</button>)}</div>
    </div>
    <div className="spring-stage" ref={stage} tabIndex={0} role="application" aria-label="Spring playground. Click, drag or use the arrow keys to move the target." onPointerDown={onPointer} onPointerMove={onPointer} onKeyDown={onKey}>
      <span className="spring-dot" ref={dot} />
      <p>Move the pointer. The dot follows on a spring.</p>
    </div>
    <code>stiffness {presets[preset].stiffness} · damping {presets[preset].damping}</code>
  </div>;
}
