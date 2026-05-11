import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Phone, MapPin, Coffee } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../utils/data';

const items = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, color: '#ff6b4a' },
  { icon: Linkedin, label: 'LinkedIn', value: 'shreyash-pandey', href: profile.linkedin, color: '#f5a524' },
  { icon: Github, label: 'GitHub', value: 'Shre9198', href: profile.github, color: '#3ddca0' },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}`, color: '#ffd58a' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative">
      <SectionHeading
        kicker="// 06 - CONTACT"
        title={<>Let's build <span className="text-gradient">something good</span>.</>}
        sub="Open to internships, full-time roles, and interesting collaborations. The fastest way to reach me is email."
      />

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-strong neon-edge p-6 md:p-10"
        >
          <p className="font-mono text-xs tracking-[.32em] sm:tracking-[.4em] text-mint-400 mb-4">// PING ME</p>
          <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            I reply <span className="text-gradient">fast</span>. <br /> Coffee chats welcome.
          </h3>
          <p className="mt-6 text-cream/70 leading-relaxed">
            Whether it's a hackathon idea, an internship, or a question about ADAS systems -
            send a message. I treat every email like a real conversation.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-cream/60">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-amber-400" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Coffee size={16} className="text-coral-400" /> Open to chats
            </span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((it, i) => (
            <motion.a
              key={it.label}
              href={it.href}
              target={it.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass p-5 group hover:-translate-y-1 transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 grid place-items-center rounded-xl" style={{ background: it.color, boxShadow: `0 0 18px ${it.color}66` }}>
                  <it.icon size={18} className="text-ink-900" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[.3em] text-cream/50">{it.label.toUpperCase()}</p>
                  <p className="font-display text-cream group-hover:text-amber-300 transition break-words">{it.value}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      <footer className="mt-24 pt-8 border-t border-amber-400/10 flex flex-wrap items-center justify-between gap-4 text-sm text-cream/55 font-mono">
        <p>(c) {new Date().getFullYear()} {profile.name}. Built with React - Three.js - Framer Motion.</p>
        <p>Crafted with coffee + a lot of <span className="text-coral-400">curiosity</span>.</p>
      </footer>
    </section>
  );
}
