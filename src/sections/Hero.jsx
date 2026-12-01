import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/content';
import { EASE, Magnetic, SplitText } from '../components/primitives';
import { scrollToId } from '../store';

function RotatingWord({ words, play }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!play) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 3000);
    return () => clearInterval(id);
  }, [play, words.length]);
  return (
    <span className="rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          className="rotator-word"
          initial={{ y: '70%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-70%', opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.42, ease: EASE }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
      <span className="rotator-caret" />
    </span>
  );
}


export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const fade = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1.1, ease: EASE, delay },
  });

  return (
    <section id="top" ref={ref} className="hero" data-scene>
      <motion.div className="hero-inner container" style={{ y, opacity }}>
        <motion.div className="hero-status" {...fade(0.9)}>
          <span className="live-dot" />
          <span>Currently</span>
          <b>{profile.status}</b>
        </motion.div>

        <h1 className="hero-name" aria-label={`${profile.firstName} ${profile.middleName}`}>
          <SplitText text={profile.firstName} play={ready} delay={0.3} stagger={0.055} duration={1.3} className="hero-name-1" />
          <SplitText
            text={profile.middleName}
            play={ready}
            delay={0.62}
            stagger={0.055}
            duration={1.3}
            className="hero-name-2"
            gradient
          />
        </h1>

        <motion.div className="hero-fullname" {...fade(1.2)}>
          <span className="hero-rule" />
          {profile.fullName}
        </motion.div>

        <div className="hero-lower">
          <div className="hero-tagline">
            {profile.tagline.map((line, i) => (
              <motion.p key={line} {...fade(1.25 + i * 0.12)}>
                {line}
              </motion.p>
            ))}
          </div>

          <motion.div className="hero-build" {...fade(1.65)}>
            <span className="hero-build-label">I build</span>
            <RotatingWord words={profile.rotating} play={ready} />
          </motion.div>
        </div>

      </motion.div>

      <motion.div className="hero-annot" {...fade(2.1)} aria-hidden="true">
        <span className="hero-annot-line" />
        <span className="hero-annot-text">
          <b>T²</b> a triangulated torus
          <br />
          PL manifolds were my thesis
        </span>
      </motion.div>

      <motion.div className="hero-scroll" {...fade(2.2)}>
        <Magnetic strength={0.4}>
          <button type="button" onClick={() => scrollToId('manifesto')} data-cursor="Scroll" aria-label="Scroll to about">
            <span className="hero-scroll-ring">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path id="circlePath" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text>
                  <textPath href="#circlePath">SCROLL TO EXPLORE · SCROLL TO EXPLORE · </textPath>
                </text>
              </svg>
              <span className="hero-scroll-arrow">↓</span>
            </span>
          </button>
        </Magnetic>
      </motion.div>
    </section>
  );
}
