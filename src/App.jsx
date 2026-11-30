import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hud from './components/Hud';
import Hero from './sections/Hero';
import Manifesto from './sections/Manifesto';
import Experience from './sections/Experience';
import Impact from './sections/Impact';
import Strategy from './sections/Strategy';
import Education from './sections/Education';
import Leadership from './sections/Leadership';
import Toolkit from './sections/Toolkit';
import Contact from './sections/Contact';
import useMediaQuery from './hooks/useMediaQuery';
import { store } from './store';

// three.js is the heaviest dependency: load it in parallel with the intro loader
const Scene = lazy(() => import('./three/Scene'));

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  // particle budget is fixed at first paint so the GPU buffers are built once
  const [rows] = useState(() => (window.matchMedia('(max-width: 768px)').matches ? 28 : 56));

  // smooth scrolling
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, autoRaf: true, anchors: false });
    store.lenis = lenis;
    lenis.stop();
    return () => {
      lenis.destroy();
      store.lenis = null;
    };
  }, []);

  // pointer -> shared store (read every frame by the WebGL layer)
  useEffect(() => {
    const onMove = (e) => {
      const m = store.mouse;
      m.x = e.clientX;
      m.y = e.clientY;
      m.nx = (e.clientX / window.innerWidth) * 2 - 1;
      m.ny = -((e.clientY / window.innerHeight) * 2 - 1);
      m.lastMove = performance.now();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('has-cursor', finePointer);
  }, [finePointer]);

  const onLoaded = useCallback(() => {
    store.ready = true;
    store.readyAt = performance.now();
    setLoaded(true);
    store.lenis?.start();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <Scene rows={rows} reducedMotion={reducedMotion} />
      </Suspense>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <AnimatePresence>{!loaded && <Loader key="loader" onDone={onLoaded} />}</AnimatePresence>

      {finePointer && <Cursor />}
      <Nav ready={loaded} />
      <Hud ready={loaded} />

      <main className={loaded ? 'is-ready' : ''}>
        <Hero ready={loaded} />
        <Manifesto />
        <Experience />
        <Impact />
        <Strategy />
        <Education />
        <Leadership />
        <Toolkit />
        <Contact />
      </main>
    </MotionConfig>
  );
}
