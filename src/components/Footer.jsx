import { FiHeart, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personal } from '../utils/data';

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-secondary text-sm flex items-center gap-2">
          © {new Date().getFullYear()} {personal.name} • Built with
          <FiHeart className="text-neon-pink animate-pulse" /> & React + Three.js
        </p>
        <div className="flex items-center gap-4">
          <a href={personal.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-neon-cyan transition"><FiGithub /></a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-neon-cyan transition"><FiLinkedin /></a>
          <a href={`mailto:${personal.email}`} className="text-secondary hover:text-neon-cyan transition"><FiMail /></a>
        </div>
      </div>
    </footer>
  );
}
