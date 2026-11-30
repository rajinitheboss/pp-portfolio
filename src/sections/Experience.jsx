import SectionHeading from '../components/SectionHeading';
import { Reveal, ScrambleText, useSpotlight } from '../components/primitives';
import { experience } from '../data/content';
import { VISUALS } from '../visuals/WorkVisuals';

function Highlight({ h, i }) {
  const Visual = VISUALS[h.k];
  const spot = useSpotlight();
  return (
    <Reveal className="hl-wrap" delay={0.05} y={70} amount={0.15}>
      <article className="hl glass spot-follow" onPointerMove={spot}>
        {Visual && (
          <div className="hl-visual">
            <Visual />
          </div>
        )}
        <div className="hl-body">
          <div className="hl-head">
            <span className="hl-index">{String(i + 1).padStart(2, '0')}</span>
            <h4 className="hl-title">{h.title}</h4>
          </div>
          <p className="hl-text">{h.text}</p>
          {h.metric && (
            <div className="hl-metric">
              <span className="hl-metric-v">{h.metric}</span>
              <span className="hl-metric-l">{h.metricLabel}</span>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function Job({ job, n }) {
  return (
    <div className={`job job-${job.id}`}>
      <aside className="job-side">
        <div className="job-sticky">
          <Reveal>
            <span className="job-n">
              {String(n + 1).padStart(2, '0')} / {String(experience.length).padStart(2, '0')}
            </span>
            <h3 className="job-company">{job.company}</h3>
            <span className="job-unit">{job.unit}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="job-role">{job.role}</div>
            <div className="job-meta">
              <span>
                <ScrambleText text={job.period} />
              </span>
              <span className="job-meta-sep" />
              <span>{job.location}</span>
            </div>
            <p className="job-summary">{job.summary}</p>
            <ul className="chips">
              {job.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </aside>
      <div className="job-highlights">
        {job.highlights.map((h, i) => (
          <Highlight key={h.k} h={h} i={i} />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section experience" data-scene>
      <div className="container">
        <SectionHeading
          index="02"
          label="Experience"
          title="Where theory"
          italic="met production."
          intro="Two years building AI tooling and risk platforms at Goldman Sachs, preceded by credit-risk analytics at American Express."
        />
        {experience.map((job, n) => (
          <Job key={job.id} job={job} n={n} />
        ))}
      </div>
    </section>
  );
}
