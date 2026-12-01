import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_IN_OUT } from './primitives';
import { profile } from '../data/content';

const BOOT = [
  { at: 8, text: 'triangulating manifold', ok: 'T²' },
  { at: 32, text: 'compiling experience', ok: 'GS · AXP' },
  { at: 58, text: 'sizing markets', ok: '₩ · £' },
  { at: 84, text: 'computing χ = V − E + F', ok: '0' },
];

// assembled back-to-front so the front face seals the counter inside
const FACES = ['back', 'bottom', 'left', 'right', 'top', 'front'];
const FACE_AT = [2, 14, 28, 44, 60, 76];

export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    let raf;
    let fontsReady = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      fontsReady = true;
    });
    // accumulate clamped frame deltas so a busy first frame can't skip the intro
    const duration = 2600;
    let elapsed = 0;
    let last = null;
    const tick = (now) => {
      if (last !== null) elapsed += Math.min(now - last, 50);
      last = now;
      const t = Math.min(1, elapsed / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setCount(Math.round(eased * 100));
      if (t < 1 || !fontsReady) {
        raf = requestAnimationFrame(tick);
      } else if (!done.current) {
        done.current = true;
        setTimeout(onDone, 380);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="loader"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 1.15, ease: EASE_IN_OUT }}
    >
      <div className="loader-top">
        <span>{profile.fullName}</span>
        <span>Portfolio — MMXXVI</span>
      </div>

      <div className="loader-center">
        <div className="loader-stage">
          <div className="loader-scene">
            <div className="loader-cube" aria-hidden="true">
              {FACES.map((f, i) => (
                <div key={f} className={`cube-face cube-${f}`}>
                  <div className={`cube-face-in${count >= FACE_AT[i] ? ' is-on' : ''}`} />
                </div>
              ))}
            </div>
            <div className="loader-count">
              <span>{String(count).padStart(3, '0')}</span>
            </div>
          </div>
          <div className="loader-floor" aria-hidden="true" />
        </div>
      </div>

      <div className="loader-bottom">
        <ul className="loader-log">
          {BOOT.map((b) => (
            <li key={b.text} className={count >= b.at ? 'is-on' : ''}>
              <span className="loader-caret">›</span> {b.text}
              <span className="loader-dots" />
              <span className="loader-ok">{count >= b.at + 12 ? b.ok : '…'}</span>
            </li>
          ))}
        </ul>
        <div className="loader-bar">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </div>
    </motion.div>
  );
}
