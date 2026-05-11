import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../utils/data';

function TiltCard({ project, idx }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateZ(0)`;
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  };

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: idx * 0.08 }}
      className="tilt glass-strong neon-edge group block p-6 md:p-8 relative overflow-hidden min-h-[360px]"
      style={{
        background:
          'radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(245,165,36,.18), transparent 45%), rgba(15,13,10,.65)',
      }}
    >
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <p className="font-mono text-[10px] tracking-[.3em] text-mint-400">PROJECT - 0{idx + 1}</p>
            <h3 className="font-display text-2xl md:text-3xl font-bold mt-2">
              {project.name}
            </h3>
            <p className="text-amber-300/90 text-sm mt-1">{project.sub}</p>
          </div>
          <div className="w-11 h-11 grid place-items-center rounded-full bg-ink-700/70 border border-amber-400/20 group-hover:bg-coral-500 group-hover:text-ink-900 transition">
            <ArrowUpRight size={18} />
          </div>
        </div>
        <p className="text-cream/75 mt-4 leading-relaxed">{project.desc}</p>
        <div className="flex flex-wrap gap-2 mt-auto pt-6">
          {project.stack.map((s) => (
            <span key={s} className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-ink-700/70 border border-amber-400/10 text-cream/70">
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative">
      <SectionHeading
        kicker="// 03 - PROJECTS"
        title={<>Things I've <span className="text-gradient">actually shipped</span>.</>}
        sub="Side-projects that taught me how to architect, debug and document - not just to code."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => <TiltCard key={p.name} project={p} idx={i} />)}
      </div>
    </section>
  );
}
