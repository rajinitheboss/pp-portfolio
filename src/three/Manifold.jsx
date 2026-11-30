import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { buildShapeData } from './shapes';
import { vertexShader, fragmentShader } from './shaders';
import { scenes } from '../data/scenes';
import { store } from '../store';

const smoothstep = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const { damp, lerp } = THREE.MathUtils;

const sceneColors = scenes.map((s) => s.colors.map((c) => new THREE.Color(c)));

export default function Manifold({ rows, reducedMotion }) {
  const { gl, camera } = useThree();
  const outer = useRef();
  const inner = useRef();
  const sections = useRef([]);
  const current = useRef(0);
  const mouseStrength = useRef(0);
  const parallax = useRef({ x: 0, y: 0 });
  const spin = useRef(0);
  const tmp = useMemo(
    () => ({ v: new THREE.Vector3(), dir: new THREE.Vector3(), mouse: new THREE.Vector3(99, 99, 0) }),
    []
  );

  const built = useMemo(() => buildShapeData(rows), [rows]);

  const texture = useMemo(() => {
    const t = new THREE.DataTexture(built.data, built.width, built.height, THREE.RGBAFormat, THREE.FloatType);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  }, [built]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(built.positions, 3));
    g.setAttribute('aRef', new THREE.BufferAttribute(built.refs, 2));
    g.setAttribute('aRandom', new THREE.BufferAttribute(built.randoms, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);
    return g;
  }, [built]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uShapes: { value: texture },
          uTexW: { value: built.width },
          uTexH: { value: built.height },
          uRows: { value: built.rows },
          uFrom: { value: 0 },
          uTo: { value: 0 },
          uMix: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: rows > 40 ? 4.1 : 4.6 },
          uPixelRatio: { value: gl.getPixelRatio() },
          uScatter: { value: 3 },
          uCalm: { value: reducedMotion ? 0.35 : 1 },
          uMouse: { value: new THREE.Vector3(99, 99, 0) },
          uMouseStrength: { value: 0 },
          uOpacity: { value: 1 },
          uColorA: { value: sceneColors[0][0].clone() },
          uColorB: { value: sceneColors[0][1].clone() },
          uColorC: { value: sceneColors[0][2].clone() },
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [texture, built]
  );

  useEffect(() => {
    const query = () => {
      sections.current = Array.from(document.querySelectorAll('[data-scene]'));
    };
    query();
    window.addEventListener('resize', query);
    return () => {
      window.removeEventListener('resize', query);
    };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
    [geometry, material, texture]
  );

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 20);
    const u = material.uniforms;
    const time = state.clock.elapsedTime;
    u.uTime.value = time;
    u.uPixelRatio.value = gl.getPixelRatio();

    // ---- scroll -> continuous scene index -------------------------------
    if (sections.current.length < 2) {
      sections.current = Array.from(document.querySelectorAll('[data-scene]'));
    }
    const els = sections.current;
    const vh = window.innerHeight;
    const last = Math.min(els.length, scenes.length) - 1;
    let target = 0;
    for (let i = 0; i < last; i++) {
      const top = els[i + 1].getBoundingClientRect().top;
      target += smoothstep(vh * 0.9, vh * 0.2, top);
    }
    current.current = damp(current.current, target, 3.4, dt);
    const cur = Math.min(Math.max(current.current, 0), Math.max(last, 0));
    const from = Math.floor(cur);
    const to = Math.min(from + 1, scenes.length - 1);
    const mix = from === to ? 0 : cur - from;
    store.sceneFloat = cur;
    store.setScene(Math.min(Math.round(cur), scenes.length - 1));

    const A = scenes[from];
    const B = scenes[to];
    u.uFrom.value = A.shape;
    u.uTo.value = B.shape;
    u.uMix.value = mix;

    const e = easeInOut(mix);
    u.uColorA.value.lerpColors(sceneColors[from][0], sceneColors[to][0], e);
    u.uColorB.value.lerpColors(sceneColors[from][1], sceneColors[to][1], e);
    u.uColorC.value.lerpColors(sceneColors[from][2], sceneColors[to][2], e);

    // ---- intro: particles collapse out of chaos into the torus -----------
    const introT = store.ready ? Math.min(1, (performance.now() - store.readyAt) / 2600) : 0;
    const intro = easeOutCubic(introT);
    u.uScatter.value = (1 - intro) * 2.6;

    // ---- layout responsiveness ------------------------------------------
    const aspect = state.size.width / state.size.height;
    const narrow = aspect < 0.95;
    const xFactor = narrow ? 0 : Math.min(1, (aspect - 0.95) / 0.6) * 1;
    const sizeFactor = narrow ? Math.max(0.5, aspect * 1.05) : 1;
    const opacityFactor = narrow ? 0.7 : 1;

    const g = outer.current;
    const tx = lerp(A.x, B.x, e) * xFactor;
    const ty = lerp(A.y, B.y, e) + Math.sin(time * 0.6) * 0.06;
    const ts = lerp(A.scale, B.scale, e) * sizeFactor * lerp(0.55, 1, intro);
    g.position.x = damp(g.position.x, tx, 4, dt);
    g.position.y = damp(g.position.y, ty, 4, dt);
    g.scale.setScalar(damp(g.scale.x || 0.001, ts, 4, dt));

    // ---- mouse --------------------------------------------------------
    const m = store.mouse;
    parallax.current.x = damp(parallax.current.x, m.nx, 2.5, dt);
    parallax.current.y = damp(parallax.current.y, m.ny, 2.5, dt);
    const tilt = lerp(A.tilt, B.tilt, e);
    g.rotation.x = damp(g.rotation.x, -tilt - parallax.current.y * 0.18, 5, dt);
    g.rotation.y = damp(g.rotation.y, parallax.current.x * 0.28, 5, dt);

    tmp.v.set(m.nx, m.ny, 0.5).unproject(camera);
    tmp.dir.copy(tmp.v).sub(camera.position).normalize();
    const dist = -camera.position.z / tmp.dir.z;
    tmp.mouse.copy(camera.position).addScaledVector(tmp.dir, dist);
    u.uMouse.value.copy(tmp.mouse);
    const active = performance.now() - m.lastMove < 1400 ? 1 : 0;
    mouseStrength.current = damp(mouseStrength.current, active, 2.2, dt);
    u.uMouseStrength.value = mouseStrength.current * intro * (reducedMotion ? 0.4 : 1);

    // ---- spin: faster while scrolling -----------------------------------
    const velocity = store.lenis ? Math.abs(store.lenis.velocity || 0) : 0;
    const speed = (reducedMotion ? 0.03 : 0.075) + Math.min(velocity * 0.006, 0.5) + (1 - intro) * 1.4;
    spin.current += dt * speed;
    inner.current.rotation.z = spin.current;

    u.uOpacity.value = damp(u.uOpacity.value, lerp(A.opacity, B.opacity, e) * opacityFactor, 4, dt);
  });

  return (
    <group ref={outer}>
      <points ref={inner} geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}
