import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Reveal, TiltCard } from '../components/primitives';
import { dimensions, manifesto } from '../data/content';

function Word({ word, highlight, range, progress }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span className={`m-word ${highlight ? 'is-hl' : ''}`} style={{ opacity, y }}>
      {word}
    </motion.span>
  );
}

function ScrollParagraph({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const tokens = useMemo(() => {
    let on = false;
    return text.split(' ').map((raw) => {
      let w = raw;
      if (w.startsWith('[')) {
        on = true;
        w = w.slice(1);
      }
      const hl = on;
      if (w.includes(']')) {
        on = false;
        w = w.replace(']', '');
      }
      return { w, hl };
    });
  }, [text]);
  const plain = tokens.map((t) => t.w).join(' ');
  return (
    <p ref={ref} className="manifesto-text" aria-label={plain}>
      {tokens.map((t, i) => {
        const start = i / tokens.length;
        const end = start + 1 / tokens.length;
        return (
          <span key={i} aria-hidden="true">
            <Word word={t.w} highlight={t.hl} range={[start, end]} progress={scrollYProgress} />{' '}
          </span>
        );
      })}
    </p>
  );
}

export default function Manifesto() {
  return (
    <section id="manifesto" className="section manifesto" data-scene>
      <div className="container">
        <SectionHeading index="01" label="About" title="One question," italic="three manifolds." />
        <ScrollParagraph text={manifesto} />

        <div className="dims">
          {dimensions.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.12} y={60}>
              <TiltCard className="dim glass" style={{ '--accent': d.accent }} intensity={8}>
                <div className="dim-top">
                  <span className="dim-axis">{d.axis}-axis</span>
                  <span className="dim-period">{d.period}</span>
                </div>
                <span className="dim-glyph">{d.glyph}</span>
                <h3 className="dim-title">{d.title}</h3>
                <span className="dim-place">{d.place}</span>
                <p className="dim-text">{d.text}</p>
                <span className="dim-glow" />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
