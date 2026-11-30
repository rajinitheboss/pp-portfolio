import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.76, 0, 0.24, 1];

const STOPS = [
  [94, 231, 255],
  [139, 123, 255],
  [255, 111, 163],
  [255, 184, 107],
];
/** Colour at t∈[0,1] along the brand gradient (cyan → violet → rose → amber). */
export function gradientAt(t) {
  const x = Math.min(0.9999, Math.max(0, t)) * (STOPS.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const c = a.map((v, k) => Math.round(v + (b[k] - v) * f));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

/* -------------------------------------------------------------------------- */
/* SplitText — masked, staggered letter reveal                                 */
/* -------------------------------------------------------------------------- */
export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.03,
  duration = 1.1,
  play,
  as: Tag = 'span',
  once = true,
  gradient = false,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '0px 0px -12% 0px' });
  const show = play === undefined ? inView : play && inView;
  const words = text.split(' ');
  const total = text.replace(/ /g, '').length;
  let index = 0;
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {words.map((word, wi) => (
        <span className="split-word" key={wi} aria-hidden="true">
          {Array.from(word).map((ch, ci) => {
            const i = index++;
            return (
              <span className="split-mask" key={ci}>
                <motion.span
                  className="split-char"
                  initial={{ y: '115%', rotate: 6 }}
                  animate={show ? { y: '0%', rotate: 0 } : { y: '115%', rotate: 6 }}
                  transition={{ duration, ease: EASE, delay: delay + i * stagger }}
                  style={gradient ? { color: gradientAt(total > 1 ? i / (total - 1) : 0) } : undefined}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="split-space">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* Reveal — fade up when scrolled into view (no filter: it would break the
   backdrop blur of glass children)                               */
/* -------------------------------------------------------------------------- */
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', amount = 0.25, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrambleText — decodes from random glyphs into the final string             */
/* -------------------------------------------------------------------------- */
const GLYPHS = '∂∑λπ∫∇≈≠01ABCDEFGHJKLMNPRSTUVXYZ#%&*+<>/';
export function ScrambleText({ text, className = '', duration = 700, trigger = 'view', hover = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [out, setOut] = useState(trigger === 'view' ? text.replace(/\S/g, ' ') : text);
  const frame = useRef(0);

  const run = () => {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const reveal = Math.floor(p * text.length);
      let s = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < reveal || ch === ' ') s += ch;
        else s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (trigger === 'view' && inView) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  useEffect(() => {
    if (trigger === 'change') run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <span
      ref={ref}
      className={`scramble ${className}`}
      aria-label={text}
      onMouseEnter={hover ? run : undefined}
    >
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Counter — counts up once visible                                            */
/* -------------------------------------------------------------------------- */
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 2.2, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, duration]);
  const formatted = display.toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* TiltCard — physical 3D tilt with a light spot that follows the pointer      */
/* -------------------------------------------------------------------------- */
export function TiltCard({ children, className = '', intensity = 10, style, ...rest }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 18, mass: 0.6 });
  const sry = useSpring(ry, { stiffness: 140, damping: 18, mass: 0.6 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * intensity * 2);
    rx.set(-(py - 0.5) * intensity * 2);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt spot ${className}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100, ...style }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Spotlight — light that follows the pointer (no tilt)                        */
/* -------------------------------------------------------------------------- */
export function useSpotlight() {
  return (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
}

/* -------------------------------------------------------------------------- */
/* Magnetic — element leans toward the cursor                                  */
/* -------------------------------------------------------------------------- */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });
  const innerX = useTransform(sx, (v) => v * 0.4);
  const innerY = useTransform(sy, (v) => v * 0.4);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div className="magnetic-inner" style={{ x: innerX, y: innerY }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
