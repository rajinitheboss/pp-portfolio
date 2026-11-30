// Ashima Arts 3D simplex noise (MIT) — used to make the particles breathe and swirl.
const noise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

export const vertexShader = /* glsl */ `
uniform sampler2D uShapes;
uniform float uTexW;
uniform float uTexH;
uniform float uRows;
uniform float uFrom;
uniform float uTo;
uniform float uMix;
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
uniform float uScatter;
uniform float uCalm;
uniform vec3 uMouse;
uniform float uMouseStrength;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;

attribute vec2 aRef;
attribute float aRandom;

varying vec3 vColor;
varying float vAlpha;

${noise}

vec3 shapePoint(float s) {
  vec2 uv = vec2((aRef.x + 0.5) / uTexW, (s * uRows + aRef.y + 0.5) / uTexH);
  return texture2D(uShapes, uv).xyz;
}

void main() {
  vec3 a = shapePoint(uFrom);
  vec3 b = shapePoint(uTo);

  // staggered, eased morph — every particle leaves at a slightly different time
  float delay = aRandom * 0.35;
  float t = clamp((uMix - delay) / 0.65, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 pos = mix(a, b, t);

  // turbulence: gentle at rest, a swirling storm mid-transition
  float transit = sin(t * 3.14159265);
  float amp = (0.05 + transit * 0.85) * uCalm + uScatter;
  vec3 np = pos * 0.42 + vec3(uTime * 0.07, uTime * 0.05, -uTime * 0.06);
  vec3 disp = vec3(
    snoise(np),
    snoise(np + vec3(31.4, -12.9, 7.7)),
    snoise(np + vec3(-17.7, 8.3, 51.0))
  );
  pos += disp * amp * (0.45 + aRandom * 0.55);

  vec4 world = modelMatrix * vec4(pos, 1.0);

  // cursor parts the particles like a hand through sand
  vec3 toMouse = world.xyz - uMouse;
  float d = length(toMouse.xy);
  float force = smoothstep(1.5, 0.0, d) * uMouseStrength;
  world.xy += normalize(toMouse.xy + vec2(0.0001)) * force * 0.5;
  world.z += force * 0.35;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  float depth = -mv.z;
  float size = uSize * (0.45 + aRandom * 0.95);
  size *= 0.82 + 0.18 * sin(uTime * 1.7 + aRandom * 60.0);
  size *= 1.0 + force * 1.2;
  gl_PointSize = clamp(size * uPixelRatio * (7.0 / max(depth, 0.1)), 0.0, 40.0 * uPixelRatio);

  // colour: gradient across the form, with rare bright "spark" particles
  float h = clamp((pos.y + pos.z * 0.5) * 0.2 + 0.5, 0.0, 1.0);
  vec3 col = mix(uColorA, uColorB, h);
  col = mix(col, uColorC, smoothstep(0.9, 1.0, aRandom));
  col += transit * 0.12 + force * 0.35;
  vColor = col;

  float fog = mix(1.0, 0.3, smoothstep(5.0, 10.5, depth));
  float near = smoothstep(0.6, 2.4, depth);
  vAlpha = (0.32 + 0.68 * aRandom) * fog * near;
}
`;

export const fragmentShader = /* glsl */ `
uniform float uOpacity;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.0, d);
  float glow = pow(core, 2.4);
  float hot = smoothstep(0.16, 0.0, d);
  vec3 col = vColor * (0.55 + glow) + hot * 0.35;
  gl_FragColor = vec4(col, glow * vAlpha * uOpacity);
}
`;
