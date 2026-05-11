import { motion } from 'framer-motion';
import { Trophy, Briefcase, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { experience, achievements } from '../utils/data';

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <SectionHeading
        kicker="// 04 - EXPERIENCE & WINS"
        title={<>Where the <span className="text-gradient">work</span> happened.</>}
      />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-6 text-amber-300">
            <Briefcase size={18} />
            <h3 className="font-display font-semibold tracking-wide">Work Experience</h3>
          </div>
          <div className="relative pl-6 border-l border-amber-400/30">
            {experience.map((e) => (
              <motion.div
                key={`${e.role}-${e.company}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative mb-8 glass p-6"
              >
                <span className="absolute -left-[33px] top-7 w-4 h-4 rounded-full bg-coral-500 shadow-[0_0_18px_#ff6b4a]" />
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <h4 className="font-display text-xl font-semibold">{e.role}</h4>
                  <span className="text-xs font-mono text-mint-400">{e.period}</span>
                </div>
                <p className="text-amber-300/90 mt-1 text-sm">{e.company}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 text-cream/75 text-sm">
                      <span className="text-coral-400 mt-1">-</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-6 text-amber-300">
            <Trophy size={18} />
            <h3 className="font-display font-semibold tracking-wide">Achievements & Leadership</h3>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass p-5 flex items-start gap-4 hover:border-mint-400/40 transition"
              >
                <div className="w-10 h-10 rounded-xl grid place-items-center shrink-0 bg-gradient-to-br from-coral-500 to-amber-500">
                  <Sparkles size={16} className="text-ink-900" />
                </div>
                <div>
                  <p className="font-display font-semibold text-cream">{a.title}</p>
                  <p className="text-cream/65 text-sm mt-0.5">{a.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
