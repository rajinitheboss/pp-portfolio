import { Reveal, ScrambleText, SplitText } from './primitives';

/**
 * title: plain part, italic: serif-italic gradient part (rendered on its own line).
 */
export default function SectionHeading({ index, label, title, italic, intro, align = 'left' }) {
  return (
    <header className={`section-heading align-${align}`}>
      <div className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-line" />
        <ScrambleText text={label} />
      </div>
      <h2 className="display">
        <SplitText text={title} className="display-line" stagger={0.022} />
        {italic && <SplitText text={italic} className="display-line display-italic" delay={0.18} stagger={0.022} gradient />}
      </h2>
      {intro && (
        <Reveal className="section-intro" delay={0.25}>
          <p>{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
