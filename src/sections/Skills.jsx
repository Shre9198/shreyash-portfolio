import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { skills, skillIcons } from '../utils/data';

function FloatingChip({ position, label, color, idx }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.y = Math.sin(t * 0.5 + idx) * 0.4;
      ref.current.rotation.x = Math.cos(t * 0.4 + idx) * 0.2;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <group ref={ref} position={position}>
        <mesh>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.55}
            roughness={0.2}
            metalness={0.4}
            flatShading
          />
        </mesh>
        <Text position={[0, -0.85, 0]} fontSize={0.18} color="#f7ead0" anchorX="center" anchorY="middle">
          {label}
        </Text>
      </group>
    </Float>
  );
}

function SkillsCanvas() {
  const positions = skillIcons.map((_, i) => {
    const t = (i / (skillIcons.length - 1)) * Math.PI - Math.PI / 2;
    return [Math.sin(t) * 3.4, Math.sin(i * 1.7) * 0.6, Math.cos(t) * 1.2 - 1];
  });

  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0.4, 5], fov: 55 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} color="#ff6b4a" intensity={1.6} />
      <pointLight position={[-3, -2, 2]} color="#3ddca0" intensity={1.4} />
      {skillIcons.map((s, i) => (
        <FloatingChip key={s.label} position={positions[i]} label={s.label} color={s.color} idx={i} />
      ))}
    </Canvas>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <SectionHeading
        kicker="// 02 - SKILLS"
        title={<>The <span className="text-gradient">stack</span> I think in.</>}
        sub="From low-level C/C++ and embedded thinking to full-stack JS - I pick the right tool per problem, not per trend."
      />

      <div className="h-[260px] md:h-[340px] mb-12 glass neon-edge overflow-hidden">
        <SkillsCanvas />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {Object.entries(skills).map(([cat, items], idx) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="glass p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: idx % 2 ? '#3ddca0' : '#ff6b4a',
                  boxShadow: `0 0 12px ${idx % 2 ? '#3ddca0' : '#ff6b4a'}`,
                }}
              />
              <h3 className="font-display font-semibold text-amber-300">{cat}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((it) => (
                <span
                  key={it}
                  className="px-3 py-1.5 rounded-full text-xs font-mono border border-amber-400/15 bg-ink-700/40 hover:border-mint-400/60 hover:text-mint-300 transition"
                >
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
