import { useSyncExternalStore } from 'react';

// Tiny mutable store shared between the DOM layer and the WebGL layer.
// Values that change every frame are read directly (no React re-render);
// discrete values (the active scene) are exposed through a subscription.
export const store = {
  mouse: { x: 0, y: 0, nx: 0, ny: 0, lastMove: 0 },
  ready: false,
  readyAt: 0,
  lenis: null,
  scene: 0,
  sceneFloat: 0,
  listeners: new Set(),
  setScene(i) {
    if (i === this.scene) return;
    this.scene = i;
    this.listeners.forEach((l) => l());
  },
};

const subscribe = (cb) => {
  store.listeners.add(cb);
  return () => store.listeners.delete(cb);
};

export function useSceneIndex() {
  return useSyncExternalStore(subscribe, () => store.scene, () => 0);
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (store.lenis) store.lenis.scrollTo(el, { offset: 0, duration: 1.6 });
  else el.scrollIntoView({ behavior: 'smooth' });
}
