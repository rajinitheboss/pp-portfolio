import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Counter, EASE } from '../components/primitives';

/* ------------------------------------------------------------------------ */
/* MarketBubbles — TAM vs captured value, drawn to scale (area-true)          */
/* ------------------------------------------------------------------------ */
export function MarketBubbles({ part, whole, partLabel, wholeLabel, hue = 'amber' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const R = 118;
  const r = Math.max(R * Math.sqrt(part / whole), 7);
  const share = (part / whole) * 100;
  const circumference = 2 * Math.PI * (R + 14);
  return (
    <div ref={ref} className={`bubbles hue-${hue}`}>
      <svg viewBox="-150 -150 300 300" aria-hidden="true">
        <defs>
          <radialGradient id={`bubble-${hue}`} cx="35%" cy="30%" r="75%">
            <stop offset="0" stopColor="var(--hue-hi)" />
            <stop offset="1" stopColor="var(--hue)" stopOpacity="0.55" />
          </radialGradient>
          <pattern id={`dots-${hue}`} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" className="bubble-dot" />
          </pattern>
        </defs>
        <circle r={R + 14} className="bubble-ring-bg" />
        <g transform="rotate(-90)">
          <motion.circle
            r={R + 14}
            className="bubble-ring"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={inView ? { strokeDashoffset: circumference * (1 - share / 100) } : {}}
            transition={{ duration: 2, ease: EASE, delay: 0.6 }}
          />
        </g>
        <motion.circle
          r={R}
          className="bubble-whole"
          fill={`url(#dots-${hue})`}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <motion.circle
          cx={0}
          cy={R - r}
          r={r}
          fill={`url(#bubble-${hue})`}
          className="bubble-part"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
        />
      </svg>
      <span className="bubbles-label bubbles-whole-label">{wholeLabel}</span>
      <motion.span
        className="bubbles-label bubbles-part-label"
        style={{ top: `${((150 + R - 2 * r) / 300) * 100}%` }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        {partLabel}
      </motion.span>
      <span className="bubbles-caption">Areas drawn to scale</span>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* TriMesh — a triangulated disc, with its Euler characteristic             */
/* ------------------------------------------------------------------------ */
export function TriMesh({ cols = 9, rows = 4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const { tris, V, E, F } = useMemo(() => {
    let s = 11;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    const w = 360;
    const h = 150;
    const pts = [];
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const edge = i === 0 || j === 0 || i === cols || j === rows;
        const jx = edge ? 0 : (rand() - 0.5) * 18;
        const jy = edge ? 0 : (rand() - 0.5) * 14;
        pts.push([(i / cols) * w + jx, (j / rows) * h + jy]);
      }
    }
    const idx = (i, j) => j * (cols + 1) + i;
    const t = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = pts[idx(i, j)];
        const b = pts[idx(i + 1, j)];
        const c = pts[idx(i, j + 1)];
        const d = pts[idx(i + 1, j + 1)];
        if ((i + j) % 2 === 0) {
          t.push([a, b, d], [a, d, c]);
        } else {
          t.push([a, b, c], [b, d, c]);
        }
      }
    }
    const v = (cols + 1) * (rows + 1);
    const e = cols * (rows + 1) + rows * (cols + 1) + cols * rows;
    return { tris: t, V: v, E: e, F: t.length };
  }, [cols, rows]);

  return (
    <div ref={ref} className="trimesh">
      <svg viewBox="-6 -6 372 162" aria-hidden="true">
        {tris.map((tri, k) => (
          <motion.path
            key={k}
            d={`M${tri[0][0]} ${tri[0][1]} L${tri[1][0]} ${tri[1][1]} L${tri[2][0]} ${tri[2][1]} Z`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.02 * k }}
          />
        ))}
      </svg>
      <div className="trimesh-euler">
        <span>
          V <b>{V}</b>
        </span>
        <span>−</span>
        <span>
          E <b>{E}</b>
        </span>
        <span>+</span>
        <span>
          F <b>{F}</b>
        </span>
        <span>=</span>
        <span className="trimesh-chi">
          χ <b>{V - E + F}</b>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Gauge — GPA dial                                                          */
/* ------------------------------------------------------------------------ */
export function Gauge({ value, max = 10, decimals = 3, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const R = 54;
  const sweep = 0.75; // 270°
  const C = 2 * Math.PI * R;
  const arc = C * sweep;
  const target = arc * (value / max);
  return (
    <div ref={ref} className="gauge">
      <svg viewBox="-70 -70 140 140" aria-hidden="true">
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#5ee7ff" />
            <stop offset="0.55" stopColor="#8b7bff" />
            <stop offset="1" stopColor="#ff6fa3" />
          </linearGradient>
        </defs>
        <g transform="rotate(135)">
          <circle r={R} className="gauge-bg" strokeDasharray={`${arc} ${C}`} />
        </g>
        <g transform="rotate(135)">
          <motion.circle
            r={R}
            className="gauge-fg"
            initial={{ strokeDasharray: `0 ${C}` }}
            animate={inView ? { strokeDasharray: `${target} ${C}` } : {}}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />
        </g>
        {Array.from({ length: 11 }, (_, i) => {
          const a = ((135 + i * 27) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={Math.cos(a) * (R + 9)}
              y1={Math.sin(a) * (R + 9)}
              x2={Math.cos(a) * (R + 13)}
              y2={Math.sin(a) * (R + 13)}
              className="gauge-tick"
            />
          );
        })}
      </svg>
      <div className="gauge-value">
        <Counter value={value} decimals={decimals} duration={2.2} />
        <span>/ {max}</span>
      </div>
      {label && <span className="gauge-label">{label}</span>}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* ProgramTimeline — where today sits inside the MSc                         */
/* ------------------------------------------------------------------------ */
export function ProgramTimeline({ start, end, labels }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const [p] = useState(() => {
    const now = Date.now();
    return Math.min(1, Math.max(0, (now - start.getTime()) / (end.getTime() - start.getTime())));
  });
  const done = p >= 1;
  return (
    <div ref={ref} className="timeline">
      <div className="timeline-track">
        <motion.span
          className="timeline-fill"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: p } : {}}
          transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
        />
        <motion.span
          className="timeline-now"
          initial={{ left: '0%', opacity: 0 }}
          animate={inView ? { left: `${p * 100}%`, opacity: 1 } : {}}
          transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
        >
          <em>{done ? 'Completed' : 'Today'}</em>
        </motion.span>
      </div>
      <div className="timeline-labels">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* SkillSphere — a rotating globe of words you can steer                      */
/* ------------------------------------------------------------------------ */
export function SkillSphere({ items }) {
  const wrap = useRef(null);
  const tagRefs = useRef([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
    const base = { x: 0.00012, y: 0.00028 };
    const target = { ...base };
    const vel = { ...base };
    let ax = 0.3;
    let ay = 0;
    let raf = 0;
    let last = performance.now();
    let running = false;
    let dragging = false;
    let lastPointer = null;

    const frame = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      vel.x += (target.x - vel.x) * 0.05;
      vel.y += (target.y - vel.y) * 0.05;
      ax += vel.x * dt;
      ay += vel.y * dt;
      const R = el.clientWidth * 0.4;
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      for (let i = 0; i < n; i++) {
        const [x0, y0, z0] = pts[i];
        // rotate around Y then X
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        const tag = tagRefs.current[i];
        if (tag) {
          tag.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${0.62 + depth * 0.55})`;
          tag.style.opacity = String(0.18 + depth * 0.82);
          tag.style.zIndex = String(Math.round(depth * 100));
          tag.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 4}px)` : 'none';
        }
      }
      if (running) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(el);

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      if (dragging && lastPointer) {
        target.y = (e.clientX - lastPointer.x) * 0.00012;
        target.x = -(e.clientY - lastPointer.y) * 0.00012;
        vel.x = target.x;
        vel.y = target.y;
        lastPointer = { x: e.clientX, y: e.clientY };
        return;
      }
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      target.y = px * 0.0016;
      target.x = -py * 0.0016;
    };
    const onLeave = () => {
      target.x = base.x;
      target.y = base.y;
      dragging = false;
    };
    const onDown = (e) => {
      dragging = true;
      lastPointer = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => {
      dragging = false;
      lastPointer = null;
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [items]);

  return (
    <div ref={wrap} className="sphere" data-cursor="Drag">
      <div className="sphere-core" />
      {items.map((it, i) => (
        <span
          key={it.label}
          ref={(node) => {
            tagRefs.current[i] = node;
          }}
          className={`sphere-tag tone-${it.tone}`}
        >
          {it.label}
        </span>
      ))}
    </div>
  );
}
