import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState('');
  const [state, setState] = useState('');

  useEffect(() => {
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf;
    let visible = false;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        document.documentElement.classList.add('cursor-visible');
      }
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
    };
    const onOver = (e) => {
      const el = e.target.closest('[data-cursor], a, button');
      if (!el) {
        setState('');
        setLabel('');
        return;
      }
      const text = el.getAttribute('data-cursor');
      setLabel(text && text !== 'link' ? text : '');
      setState(text && text !== 'link' ? 'label' : 'link');
    };
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');
    const onLeaveDoc = () => document.documentElement.classList.remove('cursor-visible');
    const onEnterDoc = () => {
      if (visible) document.documentElement.classList.add('cursor-visible');
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeaveDoc);
    document.documentElement.addEventListener('pointerenter', onEnterDoc);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeaveDoc);
      document.documentElement.removeEventListener('pointerenter', onEnterDoc);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className={`cursor-ring ${state ? `is-${state}` : ''}`}>
        <div className="cursor-ring-shape">
          <span className="cursor-label">{label}</span>
        </div>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
