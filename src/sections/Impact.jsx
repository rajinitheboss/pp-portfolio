import Marquee from '../components/Marquee';
import SectionHeading from '../components/SectionHeading';
import { Counter, Reveal, useSpotlight } from '../components/primitives';
import { impact } from '../data/content';

export default function Impact() {
  const spot = useSpotlight();
  return (
    <section id="impact" className="section impact" data-scene>
      <Marquee items={['Mathematics', 'Machines', 'Markets', 'Topology', 'Agents', 'Strategy']} />
      <div className="container">
        <SectionHeading index="✦" label="Impact" title="Measured in" italic="outcomes." align="center" />
        <div className="impact-grid">
          {impact.map((s, i) => (
            <Reveal key={s.label} delay={(i % 3) * 0.1} y={50}>
              <div className="impact-cell glass spot-follow" onPointerMove={spot}>
                <span className="impact-i">{String(i + 1).padStart(2, '0')}</span>
                <Counter
                  className="impact-v"
                  value={s.value}
                  decimals={s.decimals ?? 0}
                  prefix={s.prefix ?? ''}
                  suffix={s.suffix ?? ''}
                />
                <span className="impact-l">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Marquee
        className="marquee-alt"
        baseVelocity={1.6}
        items={['Java', 'Python', 'SQL', 'React', 'Spring Boot', 'AWS', 'Market sizing', 'Go-to-market', 'Pricing']}
      />
    </section>
  );
}
