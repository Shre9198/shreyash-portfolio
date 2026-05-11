import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import HeroScene from '../components/HeroScene';
import TypingText from '../components/TypingText';
import { profile } from '../utils/data';

const typingWords = [
  'Software Developer - B.Tech 2026',
  'Full-stack - Node - React - Python',
  'ADAS & Autonomous Vehicle AI',
  'REST APIs - Clean code - TDD',
];

export default function Hero({ mouse }) {
  return (
    <section id="hero" className="hero-section relative flex items-center overflow-hidden">
      <div className="hero-full-bleed absolute inset-0 z-0 opacity-95">
        <HeroScene mouse={mouse} />
      </div>

      <div
        className="hero-full-bleed absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 78% 48%, rgba(11,10,8,0) 0%, rgba(11,10,8,.16) 48%, rgba(11,10,8,.88) 100%)' }}
      />
      <div
        className="hero-full-bleed absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(11,10,8,.42) 0%, rgba(11,10,8,.03) 38%, rgba(11,10,8,.82) 100%)' }}
      />

      <div className="hero-content relative z-10 w-full mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-10 items-center">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex items-center gap-4 mb-8"
          >
            <div
              className="relative w-20 h-20 rounded-full p-[3px] animate-glow"
              style={{ background: 'conic-gradient(from 0deg, #ff6b4a, #f5a524, #3ddca0, #ff6b4a)' }}
            >
              <div className="relative w-full h-full rounded-full bg-ink-900 grid place-items-center overflow-hidden">
                <span className="absolute font-display font-bold text-2xl text-gradient">SP</span>
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="relative z-10 w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="font-mono text-xs tracking-[.28em] sm:tracking-[.35em] text-mint-400">HELLO, I'M</p>
              <p className="font-display text-xl text-cream/90">{profile.name}</p>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.02]"
          >
            I build <span className="text-gradient">production-grade</span><br className="hidden sm:block" />
            {' '}software that <span className="text-gradient">ships.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 min-h-8 text-base md:text-xl text-cream/80 font-mono"
          >
            <span className="text-cream/50">{'>'} </span>
            <TypingText words={typingWords} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 max-w-lg text-cream/70 leading-relaxed"
          >
            6+ months shipping production code. Hackathon finalist. McKinsey Forward graduate.
            Currently turning structured problem-solving into well-tested systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 flex flex-wrap gap-4 items-center"
          >
            <a
              href="#projects"
              className="group relative px-6 py-3 rounded-full font-display font-medium overflow-hidden"
              style={{ background: 'linear-gradient(120deg, #ff6b4a, #f5a524)' }}
            >
              <span className="relative z-10 text-ink-900">View my work -&gt;</span>
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'linear-gradient(120deg, #f5a524, #3ddca0)' }}
              />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-display font-medium glass border border-amber-400/20 hover:border-amber-400/60 transition"
            >
              Let's talk
            </a>
            <div className="flex gap-2 sm:ml-2">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-11 h-11 grid place-items-center rounded-full glass hover:text-coral-400 transition">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 grid place-items-center rounded-full glass hover:text-amber-400 transition">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="w-11 h-11 grid place-items-center rounded-full glass hover:text-mint-400 transition">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hidden md:block h-[480px]" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-cream/50 font-mono text-xs"
      >
        <span className="tracking-[.4em]">SCROLL</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
