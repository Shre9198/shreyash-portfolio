import { motion } from 'framer-motion';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] max-w-4xl glass-strong px-2.5 py-2 flex items-center gap-1 text-sm overflow-x-auto no-scrollbar"
      style={{ borderRadius: 999 }}
      aria-label="Primary navigation"
    >
      <a href="#hero" className="shrink-0 font-display font-bold text-gradient px-3 py-1.5">SP.</a>
      <span className="shrink-0 w-px h-5 bg-amber-400/20 mx-1" />
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className="shrink-0 px-3 py-1.5 rounded-full hover:bg-amber-400/10 hover:text-amber-300 transition-colors text-cream/80"
        >
          {l.label}
        </a>
      ))}
    </motion.nav>
  );
}
