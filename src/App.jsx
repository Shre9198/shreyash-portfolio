import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import { useMouse } from './hooks/useMouse';

export default function App() {
  const mouse = useMouse();

  return (
    <>
      <CursorGlow />
      <Navbar />

      {/* Animated ambient background gradients */}
      <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
             style={{ background: 'radial-gradient(circle, #ff6b4a 0%, transparent 60%)' }} />
        <div className="absolute top-[40%] -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
             style={{ background: 'radial-gradient(circle, #3ddca0 0%, transparent 60%)' }} />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
             style={{ background: 'radial-gradient(circle, #f5a524 0%, transparent 60%)' }} />
        {/* Grain */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
             style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")" }} />
      </div>

      <main className="relative">
        <Hero mouse={mouse} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
