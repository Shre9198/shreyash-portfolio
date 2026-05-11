import { Component, Suspense, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Mascot from './Mascot';
import ParticleField from './ParticleField';

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroSceneFallback />;
    }

    return this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext
      && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function SceneContents({ mouse }) {
  const { viewport } = useThree();
  const isWide = viewport.width > 6;

  return (
    <>
      <fog attach="fog" args={['#0b0a08', 9, 24]} />

      <ambientLight intensity={0.5} />
      <pointLight position={[3, 2, 4]} intensity={2.8} color="#ff6b4a" />
      <pointLight position={[-3, -1, 3]} intensity={1.8} color="#3ddca0" />
      <pointLight position={[0, 3, 2]} intensity={1.4} color="#f5a524" />

      <group position={[isWide ? 2.25 : 0.2, isWide ? 0 : -0.1, -0.2]} scale={isWide ? 1.55 : 1.05}>
        <Mascot mouse={mouse} />
      </group>
      <ParticleField count={1900} />

      <Environment preset="sunset" />
    </>
  );
}

function HeroSceneFallback() {
  return (
    <div className="hero-3d-fallback" aria-hidden>
      <div className="hero-3d-orbit hero-3d-orbit-a" />
      <div className="hero-3d-orbit hero-3d-orbit-b" />
      <div className="hero-3d-core">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export default function HeroScene({ mouse }) {
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);

  useEffect(() => {
    setCanRenderWebGL(supportsWebGL());
  }, []);

  if (!canRenderWebGL) {
    return <HeroSceneFallback />;
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        className="hero-3d-canvas"
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5.2], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        onError={() => {
          setCanRenderWebGL(false);
        }}
      >
        <Suspense fallback={<HeroSceneFallback />}>
          <SceneContents mouse={mouse} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}
