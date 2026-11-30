import { Canvas } from '@react-three/fiber';
import Manifold from './Manifold';

export default function Scene({ rows, reducedMotion }) {
  return (
    <div className="webgl" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 60 }}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false }}
        onCreated={({ gl }) => gl.setClearColor('#05060a', 1)}
      >
        <Manifold rows={rows} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
