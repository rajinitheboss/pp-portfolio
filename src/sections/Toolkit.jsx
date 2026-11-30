import { useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import { Reveal } from '../components/primitives';
import { languages, skills } from '../data/content';
import { SkillSphere } from '../visuals/Figures';

const TONES = { Engineering: 'cyan', 'Cloud & Data': 'violet', 'AI Systems': 'mint', Strategy: 'amber' };

export default function Toolkit() {
  const sphereItems = useMemo(
    () =>
      Object.entries(skills).flatMap(([group, list]) => list.map((label) => ({ label, tone: TONES[group] }))),
    []
  );
  return (
    <section id="toolkit" className="section toolkit" data-scene>
      <div className="container">
        <SectionHeading index="06" label="Toolkit" title="Instruments" italic="of the trade." />
        <div className="toolkit-grid">
          <Reveal className="toolkit-sphere" y={40}>
            <SkillSphere items={sphereItems} />
            <span className="toolkit-hint">drag or hover to steer</span>
          </Reveal>
          <div className="toolkit-lists">
            {Object.entries(skills).map(([group, list], gi) => (
              <Reveal key={group} delay={gi * 0.08} className={`skill-group tone-${TONES[group]}`}>
                <h4>
                  <span className="skill-dot" />
                  {group}
                  <span className="skill-count">{String(list.length).padStart(2, '0')}</span>
                </h4>
                <ul>
                  {list.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal delay={0.35} className="skill-group langs">
              <h4>
                <span className="skill-dot" />
                Languages
              </h4>
              <ul>
                {languages.map((l) => (
                  <li key={l.name}>
                    {l.name} <small>{l.level}</small>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
