import { motion, useScroll, useSpring } from 'framer-motion';
import { scenes } from '../data/scenes';
import { useSceneIndex } from '../store';
import useLondonTime from '../hooks/useLondonTime';
import { EASE, ScrambleText } from './primitives';

export default function Hud({ ready }) {
  const index = useSceneIndex();
  const scene = scenes[index] ?? scenes[0];
  const time = useLondonTime();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <motion.div
      className="hud"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 1.2, ease: EASE, delay: 1.4 }}
    >
      <div className="hud-fig">
        <span className="hud-fig-index">FIG. {String(index + 1).padStart(2, '0')}</span>
        <span className="hud-fig-line" />
        <span className="hud-fig-text">
          <ScrambleText text={scene.fig} trigger="change" duration={600} />
          <ScrambleText className="hud-fig-note" text={scene.note} trigger="change" duration={800} />
        </span>
      </div>

      <div className="hud-rail">
        <span className="hud-rail-num">{String(index + 1).padStart(2, '0')}</span>
        <div className="hud-rail-track">
          <motion.span style={{ scaleY: progress }} />
        </div>
        <span className="hud-rail-num">{String(scenes.length).padStart(2, '0')}</span>
      </div>

      <div className="hud-clock">
        <span className="hud-live" />
        London <b>{time}</b>
        <span className="hud-coords">51.50° N · 0.13° W</span>
      </div>
    </motion.div>
  );
}
