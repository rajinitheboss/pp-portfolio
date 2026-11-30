import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE, Magnetic, Reveal, ScrambleText, SplitText } from '../components/primitives';
import { profile } from '../data/content';
import useLondonTime from '../hooks/useLondonTime';
import { scrollToId } from '../store';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLondonTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" data-scene>
      <div className="container contact-inner">
        <div className="eyebrow">
          <span className="eyebrow-index">07</span>
          <span className="eyebrow-line" />
          <ScrambleText text="Contact" />
        </div>

        <h2 className="contact-title">
          <SplitText text="Let’s close" className="display-line" stagger={0.03} />
          <SplitText text="the loop." className="display-line display-italic" stagger={0.04} delay={0.25} gradient />
        </h2>

        <Reveal delay={0.2}>
          <p className="contact-lead">
            Open to conversations on strategy, technology and the space where they meet: consulting and TMT roles,
            speaker sessions for the TMT Club, or simply a good problem.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="contact-actions">
          <Magnetic strength={0.25}>
            <a className="btn btn-big btn-glow" href={`mailto:${profile.email}`} data-cursor="Write">
              <span className="btn-dot" />
              {profile.email}
              <span className="btn-arrow">↗</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button type="button" className="btn btn-ghost" onClick={copy} data-cursor="Copy">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'done' : 'copy'}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {copied ? 'Copied ✓' : 'Copy email'}
                </motion.span>
              </AnimatePresence>
            </button>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="Open">
              LinkedIn <span className="btn-arrow">↗</span>
            </a>
          </Magnetic>
        </Reveal>
      </div>

      <footer className="footer container">
        <div className="footer-col">
          <span className="footer-k">Based in</span>
          <span>
            {profile.location} · <b>{time}</b>
          </span>
        </div>
        <div className="footer-col">
          <span className="footer-k">Colophon</span>
          <span>React, Three.js and one very busy torus.</span>
        </div>
        <div className="footer-col footer-right">
          <span className="footer-k">© {new Date().getFullYear()}</span>
          <span>{profile.fullName}</span>
        </div>
        <button type="button" className="footer-top" onClick={() => scrollToId('top')} data-cursor="Top">
          ↑ Back to top
        </button>
      </footer>
    </section>
  );
}
