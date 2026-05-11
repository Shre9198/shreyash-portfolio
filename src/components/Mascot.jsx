import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Sphere } from '@react-three/drei';

export default function Mascot({ mouse }) {
  const group = useRef();
  const leftEye = useRef();
  const rightEye = useRef();
  const cheekL = useRef();
  const cheekR = useRef();
  const halo = useRef();
  const satellites = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      const targetX = (mouse?.nx ?? 0) * 0.6;
      const targetY = (mouse?.ny ?? 0) * 0.4;
      group.current.rotation.y += (targetX - group.current.rotation.y) * 0.1;
      group.current.rotation.x += (-targetY - group.current.rotation.x) * 0.1;
      group.current.position.y = Math.sin(t * 2.1) * 0.1;
    }

    if (halo.current) {
      halo.current.rotation.x = t * 0.85;
      halo.current.rotation.y = t * 1.25;
    }

    if (satellites.current) {
      satellites.current.rotation.y = -t * 1.55;
      satellites.current.rotation.z = Math.sin(t * 1.4) * 0.22;
    }

    const pupilOffsetX = (mouse?.nx ?? 0) * 0.06;
    const pupilOffsetY = (mouse?.ny ?? 0) * 0.05;

    if (leftEye.current) {
      leftEye.current.position.x = -0.32 + pupilOffsetX;
      leftEye.current.position.y = 0.18 + pupilOffsetY;
    }

    if (rightEye.current) {
      rightEye.current.position.x = 0.32 + pupilOffsetX;
      rightEye.current.position.y = 0.18 + pupilOffsetY;
    }

    const pulse = (Math.sin(t * 4.2) + 1) / 2;
    if (cheekL.current) cheekL.current.material.opacity = 0.45 + pulse * 0.25;
    if (cheekR.current) cheekR.current.material.opacity = 0.45 + pulse * 0.25;
  });

  return (
    <Float speed={2.8} rotationIntensity={0.45} floatIntensity={1.15}>
      <group ref={group} position={[0, 0, 0]}>
        <group ref={halo}>
          <mesh rotation={[Math.PI / 2.8, 0, 0]}>
            <torusGeometry args={[1.8, 0.012, 16, 120]} />
            <meshBasicMaterial color="#3ddca0" transparent opacity={0.72} />
          </mesh>
          <mesh rotation={[Math.PI / 2.05, 0.4, 0]}>
            <torusGeometry args={[2.08, 0.01, 16, 120]} />
            <meshBasicMaterial color="#ff6b4a" transparent opacity={0.5} />
          </mesh>
          <mesh rotation={[1.1, -0.6, 0.2]}>
            <torusGeometry args={[1.55, 0.009, 16, 120]} />
            <meshBasicMaterial color="#f5a524" transparent opacity={0.55} />
          </mesh>
        </group>

        <group ref={satellites}>
          {[
            [-1.9, 0.35, 0.25, '#3ddca0'],
            [1.78, -0.3, -0.2, '#ff6b4a'],
            [0.25, 1.82, 0.1, '#f5a524'],
          ].map(([x, y, z, color]) => (
            <mesh key={`${x}-${y}`} position={[x, y, z]}>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} roughness={0.2} />
            </mesh>
          ))}
        </group>

        <Sphere args={[1.55, 48, 48]}>
          <meshBasicMaterial color="#ff6b4a" transparent opacity={0.09} />
        </Sphere>

        <mesh>
          <sphereGeometry args={[1.15, 96, 96]} />
          <MeshDistortMaterial
            color="#f5a524"
            emissive="#ff6b4a"
            emissiveIntensity={0.45}
            distort={0.32}
            speed={4.2}
            roughness={0.25}
            metalness={0.15}
          />
        </mesh>

        <mesh position={[0, -0.35, 0.78]} scale={[0.85, 0.55, 0.4]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial
            color="#3ddca0"
            emissive="#3ddca0"
            emissiveIntensity={0.35}
            transparent
            opacity={0.8}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[-0.32, 0.18, 0.95]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial color="#fff8e7" roughness={0.3} />
        </mesh>
        <mesh position={[0.32, 0.18, 0.95]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial color="#fff8e7" roughness={0.3} />
        </mesh>

        <mesh ref={leftEye} position={[-0.32, 0.18, 1.12]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshStandardMaterial color="#0b0a08" emissive="#1f1c17" />
        </mesh>
        <mesh ref={rightEye} position={[0.32, 0.18, 1.12]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshStandardMaterial color="#0b0a08" emissive="#1f1c17" />
        </mesh>

        <mesh position={[-0.28, 0.24, 1.21]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.36, 0.24, 1.21]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0, -0.15, 1.0]}>
          <torusGeometry args={[0.18, 0.035, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#0b0a08" />
        </mesh>

        <mesh ref={cheekL} position={[-0.55, -0.05, 0.92]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshBasicMaterial color="#ff8a65" transparent opacity={0.55} />
        </mesh>
        <mesh ref={cheekR} position={[0.55, -0.05, 0.92]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshBasicMaterial color="#ff8a65" transparent opacity={0.55} />
        </mesh>

        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.45, 8]} />
          <meshStandardMaterial color="#1f1c17" />
        </mesh>
        <mesh position={[0, 1.45, 0]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="#3ddca0" emissive="#3ddca0" emissiveIntensity={1.6} />
        </mesh>
      </group>
    </Float>
  );
}
