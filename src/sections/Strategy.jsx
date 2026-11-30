import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { Reveal, useSpotlight } from '../components/primitives';
import { cases } from '../data/content';
import { MarketBubbles } from '../visuals/Figures';

function CaseCard({ c, i, total, progress }) {
  const start = i / total;
  const targetScale = 1 - (total - 1 - i) * 0.06;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, 1], [0, i === total - 1 ? 0 : 0.45]);
  const spot = useSpotlight();
  return (
    <div className="case-slot" style={{ '--i': i }}>
      <motion.article
        className={`case glass spot-follow hue-${c.hue}`}
        style={{ scale }}
        onPointerMove={spot}
      >
        <motion.span className="case-dim" style={{ opacity: dim }} />
        <div className="case-left">
          <div className="case-top">
            <span className="case-index">{c.index}</span>
            <span className="case-tag">{c.tag}</span>
          </div>
          <h3 className="case-client">{c.client}</h3>
          <p className="case-title">{c.title}</p>
          <p className="case-brief">{c.brief}</p>
          <ul className="chips">
            {c.deliverables.map((d) => (
              <li className="chip" key={d}>
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="case-right">
          <MarketBubbles {...c.ring} hue={c.hue} />
          <dl className="case-stats">
            {c.stats.map((s) => (
              <div key={s.label} className="case-stat">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.article>
    </div>
  );
}

export default function Strategy() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section id="strategy" className="section strategy" data-scene>
      <div className="container">
        <SectionHeading
          index="03"
          label="Strategy Lab"
          title="Consulting"
          italic="the numbers."
          intro="Consulting-style projects from my MSc at Imperial: sizing markets, picking the segment to win first, and pricing for a launch."
        />
        <div className="cases" ref={ref}>
          {cases.map((c, i) => (
            <CaseCard key={c.id} c={c} i={i} total={cases.length} progress={scrollYProgress} />
          ))}
        </div>
        <Reveal>
          <p className="cases-note">
            Academic projects completed during the MSc Management programme at Imperial Business School. Not affiliated
            with or endorsed by the companies named.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
