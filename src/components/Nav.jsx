import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, profile } from '../data/content';
import useActiveSection from '../hooks/useActiveSection';
import { scrollToId, store } from '../store';
import { EASE, EASE_IN_OUT, Magnetic } from './primitives';

const IDS = navLinks.map((l) => l.id);

export default function Nav({ ready }) {
  const active = useActiveSection(IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!store.lenis) return;
    if (open) store.lenis.stop();
    else store.lenis.start();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    // let the menu close (and Lenis restart) before scrolling
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 1.1 }}
      >
        <a className="nav-logo" href="#top" onClick={go('top')} data-cursor="Top">
          <span className="nav-mono">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <ellipse cx="20" cy="20" rx="17" ry="9" />
              <ellipse cx="20" cy="20" rx="6" ry="2.6" />
            </svg>
            <b>{profile.initials}</b>
          </span>
          <span className="nav-name">
            <span>{profile.firstName}</span>
            <span>{profile.middleName}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={go(l.id)}
              className={active === l.id ? 'is-active' : ''}
              aria-current={active === l.id ? 'true' : undefined}
            >
              {active === l.id && (
                <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className="nav-link-text">{l.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <Magnetic strength={0.3}>
            <a className="btn btn-glow nav-cta" href="#contact" onClick={go('contact')}>
              <span className="btn-dot" />
              Let’s talk
            </a>
          </Magnetic>
          <button
            className={`nav-burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <ul>
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: EASE }}
                >
                  <a href={`#${l.id}`} onClick={go(l.id)}>
                    <span className="menu-index">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="menu-foot">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
