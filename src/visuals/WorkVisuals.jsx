import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { EASE } from '../components/primitives';

/** Cycles 0..steps-1 while the element is on screen. */
function useCycle(steps, interval) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10% 0px -10% 0px' });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => setStep((s) => (s + 1) % steps), interval);
    return () => clearInterval(id);
  }, [inView, steps, interval]);
  return [ref, step, inView];
}

/* ------------------------------------------------------------------------ */
/* Agentic workflow: Jira ID → context → generate → test → submit            */
/* ------------------------------------------------------------------------ */
const STAGES = [
  { label: 'Jira issue', glyph: '#', log: ['$ agent run', 'JIRA-1024'] },
  { label: 'Context', glyph: '◎', log: ['✓ context', 'code, specs & history retrieved'] },
  { label: 'Generate', glyph: '</>', log: ['✓ generate', 'patch drafted'] },
  { label: 'Test', glyph: '✓', log: ['✓ test', 'suite passing'] },
  { label: 'Submit', glyph: '↗', log: ['✓ submit', 'merge request opened'] },
];

export function AgentPipeline() {
  const [ref, step] = useCycle(STAGES.length + 2, 1000);
  const progress = Math.min(step, STAGES.length - 1) / (STAGES.length - 1);
  return (
    <div ref={ref} className="viz viz-agent">
      <div className="agent-track">
        <div className="agent-line">
          <motion.span
            className="agent-line-fill"
            animate={{ scaleX: progress }}
            transition={{ duration: 0.8, ease: EASE }}
          />
          <motion.span
            className="agent-packet"
            animate={{ left: `${progress * 100}%`, opacity: step >= STAGES.length ? 0 : 1 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
        </div>
        {STAGES.map((s, i) => (
          <div
            key={s.label}
            className={`agent-node ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}
          >
            <span className="agent-node-dot">{s.glyph}</span>
            <span className="agent-node-label">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="terminal">
        <div className="terminal-bar">
          <i />
          <i />
          <i />
          <span>agent · operational-risk</span>
        </div>
        <div className="terminal-body">
          {STAGES.map((s, i) => (
            <div key={s.label} className={`terminal-line ${i <= step ? 'is-on' : ''} ${i === 0 ? 'is-cmd' : ''}`}>
              <span className="terminal-k">{s.log[0]}</span>
              <span className="terminal-v">{s.log[1]}</span>
            </div>
          ))}
          <span className={`terminal-caret ${step >= STAGES.length ? 'is-idle' : ''}`} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* AI merge-request reviewer                                                 */
/* ------------------------------------------------------------------------ */
const DIFF = [
  { t: ' ', c: 'public Threshold publish(Threshold t) {' },
  { t: '-', c: '  repo.save(t); notify(t);' },
  { t: '+', c: '  validator.check(t);' },
  { t: '+', c: '  return publisher.send(repo.save(t));' },
  { t: ' ', c: '}' },
];

export function ReviewVisual() {
  const [ref, step] = useCycle(5, 1300);
  return (
    <div ref={ref} className="viz viz-review">
      <div className="diff">
        <div className="diff-head">
          <span>ThresholdService.java</span>
          <span className="diff-stat">
            <b className="add">+2</b> <b className="del">−1</b>
          </span>
        </div>
        {DIFF.map((d, i) => (
          <div key={i} className={`diff-line diff-${d.t === '+' ? 'add' : d.t === '-' ? 'del' : 'ctx'} ${step >= 1 && i === 2 ? 'is-flag' : ''}`}>
            <span className="diff-n">{41 + i}</span>
            <span className="diff-t">{d.t}</span>
            <code>{d.c}</code>
          </div>
        ))}
      </div>
      <div className="review-thread">
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              key="c1"
              className="review-bubble"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="review-avatar">AI</span>
              <p>
                <b>L1 review · line 43</b> Guard against a null limit before validating.
              </p>
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div
              key="c2"
              className="review-bubble is-dev"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="review-avatar">AI</span>
              <p>
                <b>Feedback addressed</b> Null-check added, tests updated.
              </p>
            </motion.div>
          )}
          {step >= 3 && (
            <motion.div
              key="c3"
              className="review-summary"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              ✓ Summary generated · standards met
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* 4 legacy platforms → 1                                                    */
/* ------------------------------------------------------------------------ */
const LEGACY = [
  { x: -1, y: -1, label: 'Legacy A' },
  { x: 1, y: -1, label: 'Legacy B' },
  { x: -1, y: 1, label: 'Legacy C' },
  { x: 1, y: 1, label: 'Legacy D' },
];

export function MergeVisual() {
  const [ref, step] = useCycle(2, 2400);
  const merged = step === 1;
  return (
    <div ref={ref} className="viz viz-merge">
      <div className="merge-stage">
        {LEGACY.map((l, i) => (
          <motion.div
            key={l.label}
            className="merge-box"
            animate={{
              x: merged ? 0 : `${l.x * 92}%`,
              y: merged ? 0 : `${l.y * 70}%`,
              opacity: merged ? 0 : 1,
              scale: merged ? 0.6 : 1,
              rotate: merged ? 0 : l.x * l.y * 4,
            }}
            transition={{ duration: 1.1, ease: EASE, delay: merged ? i * 0.06 : 0.1 + i * 0.05 }}
          >
            {l.label}
          </motion.div>
        ))}
        <motion.div
          className="merge-one"
          animate={{ opacity: merged ? 1 : 0, scale: merged ? 1 : 0.5 }}
          transition={{ duration: 0.9, ease: EASE, delay: merged ? 0.45 : 0 }}
        >
          <span>Risk entity &amp; threshold management</span>
          <b>1 platform</b>
        </motion.div>
        <svg className="merge-lines" viewBox="-100 -60 200 120" preserveAspectRatio="none" aria-hidden="true">
          {LEGACY.map((l) => (
            <motion.line
              key={l.label}
              x1={l.x * 62}
              y1={l.y * 36}
              x2="0"
              y2="0"
              animate={{ pathLength: merged ? 0 : 1, opacity: merged ? 0 : 0.6 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
          ))}
        </svg>
      </div>
      <div className="merge-legend">
        <span>fewer data errors</span>
        <span>lower latency</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Threshold data → breach detection, no hands                                */
/* ------------------------------------------------------------------------ */
export function PublishVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10%' });
  const bars = [0.42, 0.7, 0.55, 0.9, 0.62, 0.78, 0.48];
  return (
    <div ref={ref} className={`viz viz-publish ${inView ? 'is-live' : ''}`}>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <defs>
          <linearGradient id="pubGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#5ee7ff" />
            <stop offset="1" stopColor="#ffb86b" />
          </linearGradient>
        </defs>
        {/* threshold source */}
        <g transform="translate(16 20)">
          <rect className="pub-panel" width="118" height="110" rx="12" />
          {bars.map((h, i) => (
            <rect
              key={i}
              className={`pub-bar ${h > 0.75 ? 'is-hot' : ''}`}
              x={14 + i * 14}
              y={96 - h * 70}
              width="8"
              height={h * 70}
              rx="2"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
          <line className="pub-threshold" x1="8" x2="110" y1={96 - 0.75 * 70} y2={96 - 0.75 * 70} />
          <text x="10" y="14" className="pub-label">thresholds</text>
        </g>
        {/* path */}
        <path id="pubPath" className="pub-path" d="M136 75 C 190 20, 220 130, 268 75" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} r="3.2" className="pub-packet">
            <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" rotate="auto">
              <mpath href="#pubPath" />
            </animateMotion>
          </circle>
        ))}
        {/* breach detection */}
        <g transform="translate(268 30)">
          <rect className="pub-panel" width="92" height="90" rx="12" />
          <circle cx="46" cy="40" r="16" className="pub-radar" />
          <circle cx="46" cy="40" r="5" className="pub-core" />
          <text x="46" y="72" textAnchor="middle" className="pub-label">breach</text>
          <text x="46" y="82" textAnchor="middle" className="pub-label">detection</text>
        </g>
        <text x="203" y="140" textAnchor="middle" className="pub-manual">manual step ✕</text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Full-stack: exploded layer cake                                            */
/* ------------------------------------------------------------------------ */
export function StackVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15%' });
  const layers = [
    { name: 'React', sub: 'interface' },
    { name: 'Spring Boot · REST', sub: 'services' },
    { name: 'AWS', sub: 'cloud' },
  ];
  return (
    <div ref={ref} className="viz viz-stack">
      <div className="stack-scene">
        {layers.map((l, i) => (
          <motion.div
            key={l.name}
            className={`stack-layer stack-layer-${i}`}
            initial={{ z: 0 }}
            animate={{ z: inView ? (1 - i) * 46 : 0 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.15 * i }}
          >
            <span>{l.name}</span>
            <small>{l.sub}</small>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* 1.5M+ credit-bureau records streaming                                     */
/* ------------------------------------------------------------------------ */
export function DataStream() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10%' });
  const cells = useMemo(() => {
    let s = 7;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    return Array.from({ length: 26 * 8 }, () => ({
      delay: rand() * 3,
      dur: 1.6 + rand() * 2.4,
      flag: rand() > 0.965,
    }));
  }, []);
  return (
    <div ref={ref} className={`viz viz-stream ${inView ? 'is-live' : ''}`}>
      <div className="stream-grid">
        {cells.map((c, i) => (
          <span
            key={i}
            className={c.flag ? 'is-flag' : ''}
            style={{ animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s` }}
          />
        ))}
      </div>
      <div className="stream-legend">
        <span>
          <i className="dot" /> bureau record
        </span>
        <span>
          <i className="dot is-flag" /> risk signal
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* APR feature construction: missing values imputed                           */
/* ------------------------------------------------------------------------ */
const TABLE = [
  [0.62, null, 0.48],
  [0.33, 0.41, null],
  [null, 0.77, 0.69],
  [0.55, 0.58, 0.6],
  [0.24, null, 0.3],
];

const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

export function ImputeVisual() {
  const [ref, step] = useCycle(3, 1700);
  return (
    <div ref={ref} className="viz viz-impute">
      <div className="impute-table">
        <div className="impute-row impute-head">
          <span>apr_m1</span>
          <span>apr_m2</span>
          <span>apr_m3</span>
          <span className="impute-feat">feature</span>
        </div>
        {TABLE.map((row, r) => {
          const fill = mean(row.filter((x) => x !== null));
          const complete = row.map((v) => v ?? fill);
          const agg = mean(complete);
          return (
            <div className="impute-row" key={r}>
              {row.map((v, c) => (
                <span key={c} className={`impute-cell ${v === null ? (step >= 1 ? 'is-filled' : 'is-missing') : ''}`}>
                  {v === null && step < 1 ? 'NaN' : complete[c].toFixed(2)}
                </span>
              ))}
              <span className={`impute-cell impute-feat ${step >= 2 ? 'is-on' : ''}`}>
                <i style={{ transform: `scaleX(${step >= 2 ? agg : 0})` }} />
              </span>
            </div>
          );
        })}
      </div>
      <div className="impute-steps">
        <span className={step === 0 ? 'is-on' : ''}>missing</span>
        <span className={step === 1 ? 'is-on' : ''}>impute</span>
        <span className={step === 2 ? 'is-on' : ''}>aggregate</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Findings → stakeholders                                                    */
/* ------------------------------------------------------------------------ */
export function PresentVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15%' });
  return (
    <div ref={ref} className="viz viz-present">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="slide"
          initial={{ rotate: 0, x: 0, y: 0 }}
          animate={inView ? { rotate: (i - 1) * 7, x: `${(i - 1) * 34}%`, y: Math.abs(i - 1) * 10 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.1 * i }}
          style={{ zIndex: i === 1 ? 3 : 1 }}
        >
          <span className="slide-title" />
          <span className="slide-line" />
          <span className="slide-line short" />
          {i === 1 && <span className="slide-stamp">Recommendation</span>}
        </motion.div>
      ))}
    </div>
  );
}

export const VISUALS = {
  agent: AgentPipeline,
  review: ReviewVisual,
  merge: MergeVisual,
  publish: PublishVisual,
  stack: StackVisual,
  records: DataStream,
  apr: ImputeVisual,
  present: PresentVisual,
};
