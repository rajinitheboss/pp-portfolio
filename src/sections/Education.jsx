import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { EASE, Reveal, TiltCard } from '../components/primitives';
import { education } from '../data/content';
import { Gauge, ProgramTimeline, TriMesh } from '../visuals/Figures';

const MSC_START = new Date(2026, 7, 1);
const MSC_END = new Date(2027, 7, 31);

export default function Education() {
  const [imperial, iitd] = education;
  return (
    <section id="education" className="section education" data-scene>
      <div className="container">
        <SectionHeading index="04" label="Education" title="Two campuses," italic="one through-line." />

        <div className="edu-grid">
          <Reveal y={70}>
            <TiltCard className="edu-card glass edu-imperial" intensity={3}>
              <div className="edu-head">
                <span className="edu-status">
                  <span className="live-dot" /> {imperial.status}
                </span>
                <span className="edu-period">{imperial.period}</span>
              </div>
              <h3 className="edu-school">{imperial.school}</h3>
              <p className="edu-degree">{imperial.degree}</p>
              <span className="edu-loc">{imperial.location}</span>

              <ProgramTimeline start={MSC_START} end={MSC_END} labels={['Aug 2026', 'Aug 2027']} />

              <div className="edu-modules">
                <span className="edu-sub">Modules</span>
                <ul>
                  {imperial.modules.map((m, i) => (
                    <motion.li
                      key={m}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.06 }}
                    >
                      {m}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal y={70} delay={0.12}>
            <TiltCard className="edu-card glass edu-iitd" intensity={3}>
              <div className="edu-head">
                <span className="edu-status">{iitd.status}</span>
                <span className="edu-period">{iitd.period}</span>
              </div>
              <h3 className="edu-school">{iitd.school}</h3>
              <p className="edu-degree">{iitd.degree}</p>
              <span className="edu-loc">{iitd.location}</span>

              <div className="edu-iitd-row">
                <Gauge value={iitd.gpa} max={10} decimals={3} label="GPA" />
                <div className="edu-thesis">
                  <span className="edu-sub">Thesis</span>
                  <p>{iitd.thesis}</p>
                  <span className="edu-thesis-note">
                    Spaces described with simplices, then computed on. Triangulate a disc any way you like: χ is
                    always 1.
                  </span>
                </div>
              </div>
              <TriMesh />
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
