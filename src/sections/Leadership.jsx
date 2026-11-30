import SectionHeading from '../components/SectionHeading';
import { Reveal, useSpotlight } from '../components/primitives';
import { leadership } from '../data/content';

export default function Leadership() {
  const spot = useSpotlight();
  return (
    <section id="leadership" className="section leadership" data-scene>
      <div className="container">
        <SectionHeading
          index="05"
          label="Leadership"
          title="People are the"
          italic="other network."
          intro="Clubs, careers offices, fundraisers and festivals. The work that taught me to get people moving in the same direction."
        />
        <div className="bento">
          {leadership.map((l, i) => (
            <Reveal key={l.role} className={`bento-item size-${l.size}`} delay={(i % 3) * 0.08} y={60} amount={0.2}>
              <article className="bento-card glass spot-follow" onPointerMove={spot}>
                <div className="bento-top">
                  <span className="bento-period">{l.period}</span>
                  {l.badge && (
                    <span className="bento-badge">
                      <span className="live-dot" /> {l.badge}
                    </span>
                  )}
                </div>
                <h3 className="bento-role">{l.role}</h3>
                <span className="bento-org">{l.org}</span>
                <p className="bento-text">{l.text}</p>
                {l.award && (
                  <div className="award">
                    <span className="award-medal" aria-hidden="true">
                      ✦
                    </span>
                    <span>
                      <small>Awarded</small>
                      {l.award}
                    </span>
                  </div>
                )}
                {l.stat && (
                  <div className="bento-stat">
                    <b>{l.stat}</b>
                    <span>{l.statLabel}</span>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
