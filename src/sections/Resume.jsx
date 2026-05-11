import { motion } from 'framer-motion';
import { Download, GraduationCap, Code2, FolderGit2, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { education, skills, projects, achievements, profile } from '../utils/data';

function Block({ icon: Icon, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass p-6"
    >
      <div className="flex items-center gap-3 mb-4 text-amber-300">
        <Icon size={18} />
        <h3 className="font-display font-semibold tracking-wide">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="relative">
      <SectionHeading
        kicker="// 05 - RESUME"
        title={<>The <span className="text-gradient">paper</span> version.</>}
        sub="Auto-rendered from the same source as my actual PDF - so what you see here is what recruiters get."
      />

      <div className="flex flex-wrap gap-4 mb-10">
        <a
          href={profile.resumeUrl}
          download
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-medium bg-gradient-to-r from-coral-500 via-amber-500 to-mint-400"
        >
          <span className="text-ink-900">Download Resume (PDF)</span>
          <Download size={18} className="text-ink-900 group-hover:translate-y-0.5 transition" />
        </a>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 rounded-full font-display font-medium glass border border-amber-400/20 hover:border-amber-400/60 transition"
        >
          Open in new tab
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Block icon={GraduationCap} title="Education">
          {education.map((e) => (
            <div key={e.school}>
              <div className="flex items-start justify-between flex-wrap gap-2">
                <h4 className="font-display text-lg">{e.school}</h4>
                <span className="text-xs font-mono text-mint-400">{e.period}</span>
              </div>
              <p className="text-cream/75 text-sm mt-1">{e.degree}</p>
              <p className="text-amber-300/90 text-sm mt-1">CGPA: {e.cgpa}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {e.coursework.map((c) => (
                  <span key={c} className="px-2 py-1 text-[11px] font-mono rounded-md bg-ink-700/70 border border-amber-400/10 text-cream/65">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Block>

        <Block icon={Code2} title="Core Skills">
          <div className="space-y-3">
            {Object.entries(skills).map(([cat, items]) => (
              <div key={cat}>
                <p className="text-xs font-mono text-mint-400 mb-1">{cat}</p>
                <p className="text-cream/80 text-sm">{items.join(' - ')}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block icon={FolderGit2} title="Selected Projects">
          <div className="space-y-4">
            {projects.map((p) => (
              <div key={p.name} className="border-l-2 pl-4 border-coral-500/60">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <h4 className="font-display text-base font-semibold">{p.name}</h4>
                  <span className="text-[11px] font-mono text-amber-300/80">{p.sub}</span>
                </div>
                <p className="text-cream/70 text-sm mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block icon={Award} title="Achievements">
          <ul className="space-y-2">
            {achievements.map((a) => (
              <li key={a.title} className="flex gap-3 text-sm">
                <span className="text-amber-400 mt-1">-</span>
                <span>
                  <span className="text-cream font-medium">{a.title}</span>
                  <span className="text-cream/60"> - {a.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </section>
  );
}
