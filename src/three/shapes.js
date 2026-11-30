// Point-cloud generators. Every generator fills exactly `n` xyz triples.
// All shapes are sized to fit roughly inside a radius-2.6 sphere.

export const TEX_WIDTH = 256;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand) {
  let u = 0;
  let v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Triangulated torus: regular (u, v) lattice so it reads as a mesh. */
function torus(n, rand) {
  const out = new Float32Array(n * 3);
  const R = 1.55;
  const r = 0.62;
  const nv = Math.floor(Math.sqrt((n * r) / R));
  const nu = Math.floor(n / nv);
  for (let i = 0; i < n; i++) {
    let u;
    let v;
    if (i < nu * nv) {
      const iu = i % nu;
      const iv = Math.floor(i / nu);
      // offset alternate rings by half a step -> triangular lattice
      u = ((iu + (iv % 2) * 0.5) / nu) * Math.PI * 2;
      v = (iv / nv) * Math.PI * 2;
    } else {
      u = rand() * Math.PI * 2;
      v = rand() * Math.PI * 2;
    }
    out[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
    out[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
    out[i * 3 + 2] = r * Math.sin(v);
  }
  return out;
}

/** (2,3) torus knot with a thin tube. */
function knot(n) {
  const out = new Float32Array(n * 3);
  const p = 2;
  const q = 3;
  const tubeR = 0.2;
  const ring = 18;
  const steps = Math.floor(n / ring);
  const curve = (t, o) => {
    const cu = Math.cos(t);
    const su = Math.sin(t);
    const quOverP = (q / p) * t;
    const cs = Math.cos(quOverP);
    o[0] = 0.62 * (2 + cs) * 0.5 * cu;
    o[1] = 0.62 * (2 + cs) * su * 0.5;
    o[2] = 0.62 * Math.sin(quOverP) * 0.5;
    return o;
  };
  const P1 = [0, 0, 0];
  const P2 = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const s = Math.min(Math.floor(i / ring), steps - 1);
    const j = i % ring;
    const t = (s / steps) * p * Math.PI * 2;
    curve(t, P1);
    curve(t + 0.01, P2);
    const T = [P2[0] - P1[0], P2[1] - P1[1], P2[2] - P1[2]];
    let N = [P2[0] + P1[0], P2[1] + P1[1], P2[2] + P1[2]];
    const B = cross(T, N);
    N = cross(B, T);
    normalize(B);
    normalize(N);
    const a = (j / ring) * Math.PI * 2 + (s % 2) * (Math.PI / ring);
    const cx = -tubeR * Math.cos(a);
    const cy = tubeR * Math.sin(a);
    const scale = 2.4;
    out[i * 3] = (P1[0] + cx * N[0] + cy * B[0]) * scale;
    out[i * 3 + 1] = (P1[1] + cx * N[1] + cy * B[1]) * scale;
    out[i * 3 + 2] = (P1[2] + cx * N[2] + cy * B[2]) * scale;
  }
  return out;
}

function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function normalize(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  v[0] /= l;
  v[1] /= l;
  v[2] /= l;
  return v;
}

/** Layered agent graph (a neural-network-like DAG). */
export const NETWORK_LAYERS = [4, 7, 9, 7, 4];
function network(n, rand) {
  const out = new Float32Array(n * 3);
  const nodes = [];
  const layerX = [-2.3, -1.15, 0, 1.15, 2.3];
  NETWORK_LAYERS.forEach((count, li) => {
    const radius = 0.35 + count * 0.15;
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2 + li * 0.4;
      nodes.push({ layer: li, p: [layerX[li], Math.cos(a) * radius, Math.sin(a) * radius] });
    }
  });
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = 0; j < nodes.length; j++) {
      if (nodes[j].layer === nodes[i].layer + 1) edges.push([nodes[i].p, nodes[j].p]);
    }
  }
  const nodeShare = Math.floor(n * 0.3);
  for (let i = 0; i < n; i++) {
    let x;
    let y;
    let z;
    if (i < nodeShare) {
      const node = nodes[i % nodes.length].p;
      const s = 0.07;
      x = node[0] + gaussian(rand) * s;
      y = node[1] + gaussian(rand) * s;
      z = node[2] + gaussian(rand) * s;
    } else {
      const e = edges[i % edges.length];
      const t = rand();
      const j = 0.012;
      x = e[0][0] + (e[1][0] - e[0][0]) * t + gaussian(rand) * j;
      y = e[0][1] + (e[1][1] - e[0][1]) * t + gaussian(rand) * j;
      z = e[0][2] + (e[1][2] - e[0][2]) * t + gaussian(rand) * j;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** Undulating risk surface. */
function landscape(n) {
  const out = new Float32Array(n * 3);
  const side = Math.floor(Math.sqrt(n));
  const size = 5.6;
  for (let i = 0; i < n; i++) {
    const ix = i % side;
    const iz = Math.floor(i / side) % side;
    const x = (ix / (side - 1) - 0.5) * size;
    const z = (iz / (side - 1) - 0.5) * size;
    const y =
      0.42 * Math.sin(x * 1.25) * Math.cos(z * 1.05) +
      0.22 * Math.sin(x * 0.55 + z * 1.6) +
      0.5 * Math.exp(-((x - 0.8) ** 2 + (z + 0.4) ** 2) * 0.9);
    // natural spin axis is +z, so height goes on z
    out[i * 3] = x;
    out[i * 3 + 1] = z;
    out[i * 3 + 2] = y;
  }
  return out;
}

function latLon(lat, lon, r) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)];
}

export const CITIES = [
  { name: 'Delhi', lat: 28.61, lon: 77.21 },
  { name: 'Hyderabad', lat: 17.39, lon: 78.49 },
  { name: 'London', lat: 51.5, lon: -0.13 },
  { name: 'Seoul', lat: 37.57, lon: 126.98 },
];

/** Fibonacci globe + great-circle arcs between the cities of the story. */
function globe(n, rand) {
  const out = new Float32Array(n * 3);
  const R = 1.9;
  const sphereCount = Math.floor(n * 0.74);
  const cityCount = Math.floor(n * 0.06);
  const arcs = [
    [CITIES[0], CITIES[1]],
    [CITIES[1], CITIES[2]],
    [CITIES[2], CITIES[3]],
  ];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    let p;
    if (i < sphereCount) {
      const y = 1 - (i / (sphereCount - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      p = [Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R];
    } else if (i < sphereCount + cityCount) {
      const c = CITIES[i % CITIES.length];
      const base = latLon(c.lat, c.lon, R);
      const s = 0.05;
      p = [base[0] + gaussian(rand) * s, base[1] + gaussian(rand) * s, base[2] + gaussian(rand) * s];
    } else {
      const [a, b] = arcs[i % arcs.length];
      const A = normalize(latLon(a.lat, a.lon, 1));
      const B = normalize(latLon(b.lat, b.lon, 1));
      const t = rand();
      const dot = Math.min(1, Math.max(-1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]));
      const omega = Math.acos(dot);
      const so = Math.sin(omega) || 1;
      const wa = Math.sin((1 - t) * omega) / so;
      const wb = Math.sin(t * omega) / so;
      const lift = R * (1 + Math.sin(t * Math.PI) * 0.22 * omega);
      p = [(A[0] * wa + B[0] * wb) * lift, (A[1] * wa + B[1] * wb) * lift, (A[2] * wa + B[2] * wb) * lift];
    }
    // rotate y-up -> z-up (poles on the spin axis)
    out[i * 3] = p[0];
    out[i * 3 + 1] = -p[2];
    out[i * 3 + 2] = p[1];
  }
  return out;
}

/** Möbius strip on a regular grid. */
function mobius(n) {
  const out = new Float32Array(n * 3);
  const nv = 26;
  const nu = Math.floor(n / nv);
  const scale = 1.75;
  for (let i = 0; i < n; i++) {
    const iu = Math.min(Math.floor(i / nv), nu - 1);
    const iv = i % nv;
    const u = (iu / nu) * Math.PI * 2;
    const v = (iv / (nv - 1) - 0.5) * 0.9;
    const x = (1 + v * Math.cos(u / 2)) * Math.cos(u);
    const y = (1 + v * Math.cos(u / 2)) * Math.sin(u);
    const z = v * Math.sin(u / 2);
    out[i * 3] = x * scale;
    out[i * 3 + 1] = y * scale;
    out[i * 3 + 2] = z * scale;
  }
  return out;
}

/** Three-armed spiral galaxy. */
function galaxy(n, rand) {
  const out = new Float32Array(n * 3);
  const arms = 3;
  for (let i = 0; i < n; i++) {
    const r = Math.pow(rand(), 1.6) * 2.9 + 0.05;
    const arm = (i % arms) * ((Math.PI * 2) / arms);
    const spin = r * 1.35;
    const spread = 0.38 * (1 - r / 3.4);
    const a = arm + spin + gaussian(rand) * spread * 0.6;
    out[i * 3] = Math.cos(a) * r + gaussian(rand) * spread * 0.25;
    out[i * 3 + 1] = Math.sin(a) * r + gaussian(rand) * spread * 0.25;
    out[i * 3 + 2] = gaussian(rand) * 0.09 * (1.2 - r / 3);
  }
  return out;
}

/** Diffuse cloud that wraps the viewer. */
function cloud(n, rand) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = rand() * 2 - 1;
    const th = rand() * Math.PI * 2;
    const rad = Math.sqrt(1 - u * u);
    const r = 2.2 + Math.pow(rand(), 0.6) * 4.8;
    out[i * 3] = Math.cos(th) * rad * r;
    out[i * 3 + 1] = u * r;
    out[i * 3 + 2] = Math.sin(th) * rad * r - 1.5;
  }
  return out;
}

const GENERATORS = [torus, knot, network, landscape, globe, mobius, galaxy, cloud];
export const SHAPE_COUNT = GENERATORS.length;

/**
 * Packs every shape into one RGBA float texture:
 * width = TEX_WIDTH, each shape occupies `rows` consecutive rows.
 */
export function buildShapeData(rows) {
  const n = TEX_WIDTH * rows;
  const height = rows * SHAPE_COUNT;
  const data = new Float32Array(TEX_WIDTH * height * 4);
  GENERATORS.forEach((gen, s) => {
    const pts = gen(n, mulberry32(1337 + s * 97));
    for (let i = 0; i < n; i++) {
      const o = (s * n + i) * 4;
      data[o] = pts[i * 3];
      data[o + 1] = pts[i * 3 + 1];
      data[o + 2] = pts[i * 3 + 2];
      data[o + 3] = 1;
    }
  });

  const refs = new Float32Array(n * 2);
  const randoms = new Float32Array(n);
  const positions = new Float32Array(n * 3);
  const rand = mulberry32(42);
  for (let i = 0; i < n; i++) {
    refs[i * 2] = i % TEX_WIDTH;
    refs[i * 2 + 1] = Math.floor(i / TEX_WIDTH);
    randoms[i] = rand();
  }
  return { data, width: TEX_WIDTH, height, rows, count: n, refs, randoms, positions };
}
