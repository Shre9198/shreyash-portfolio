import { motion } from 'framer-motion';
import { Briefcase, Coffee, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { summary, profile } from '../utils/data';

const stats = [
  { v: '6+', l: 'months in production' },
  { v: '10+', l: 'REST APIs shipped' },
  { v: '300+', l: 'hackathon teams beaten' },
  { v: '100+', l: 'DSA problems solved' },
];

const details = [
  { icon: MapPin, text: profile.location },
  { icon: GraduationCap, text: 'KIT - CSE 2026' },
  { icon: Briefcase, text: 'Currently @ RCPL' },
  { icon: Coffee, text: 'Always coffee-fueled' },
];

export default function About() {
  return (
    <section id="about" className="relative">
      <SectionHeading
        kicker="// 01 - ABOUT ME"
        title={<>An engineer who thinks <span className="text-gradient">in systems</span>, not features.</>}
      />

      <div className="grid md:grid-cols-5 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3 glass-strong p-6 md:p-10 neon-edge"
        >
          <p className="text-cream/85 leading-relaxed text-base md:text-lg">{summary}</p>
          <div className="mt-7 grid sm:grid-cols-2 gap-3 text-sm font-mono">
            {details.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-cream/65">
                <Icon size={15} className="text-amber-400" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass p-5 md:p-6 neon-edge min-h-32"
            >
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{s.v}</div>
              <div className="text-xs text-cream/60 mt-2 tracking-wider leading-relaxed">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
