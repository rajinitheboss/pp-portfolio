# Akshaya Pushpa — Portfolio

**Mathematics · Machines · Markets.** A single-page portfolio built with React, Vite and Three.js.

One particle "manifold" of about 14k points sits behind the whole page. As you scroll, it morphs from shape to shape, and each shape echoes a chapter of the story:

| Chapter | Shape | Why |
| --- | --- | --- |
| Hero | Triangulated torus T² | PL manifolds were the thesis |
| About | Trefoil knot | one question, many manifolds |
| Experience | Layered agent graph | agentic AI at Goldman Sachs |
| Impact | Threshold landscape | risk thresholds and breaches |
| Strategy Lab | Globe with great-circle arcs | Delhi → Hyderabad → London → Seoul |
| Education | Möbius strip | topology, one side, one edge |
| Leadership | Spiral galaxy | people as a network |
| Toolkit | Point cloud | — |
| Contact | Torus again | every loop closes |

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Editing content

All résumé text lives in `src/data/content.js`. The 3D chapters (shape, position, colours, HUD caption) are in `src/data/scenes.js`.

## Structure

```
src/
  three/        particle manifold: shape generators, GLSL shaders, scroll-driven morphing
  sections/     Hero, Manifesto, Experience, Impact, Strategy, Education, Leadership, Toolkit, Contact
  visuals/      animated work visuals (agent pipeline, AI reviewer, 4→1 merge, data stream, etc.)
  components/   loader, nav, HUD, cursor, marquee and motion primitives
  styles/       design tokens, glass materials, section and visual styles
```

Respects `prefers-reduced-motion`. Uses fewer particles on small screens. The custom cursor only appears with a fine pointer.
