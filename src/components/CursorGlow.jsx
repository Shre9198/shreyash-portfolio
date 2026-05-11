import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const dot = useRef(null);
  const ring = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };
    window.addEventListener('mousemove', onMove);

    let raf;
    const tick = () => {
      ringPos.current.x += (target.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (target.current.y - ringPos.current.y) * 0.15;
      if (ring.current) {
        ring.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="custom-cursor fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 38, height: 38, top: 0, left: 0,
          borderRadius: '999px',
          border: '1.5px solid rgba(245,165,36,.65)',
          boxShadow: '0 0 24px rgba(255,107,74,.35), inset 0 0 12px rgba(61,220,160,.25)',
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={dot}
        aria-hidden
        className="custom-cursor fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 8, height: 8, top: 0, left: 0,
          borderRadius: '999px',
          background: 'radial-gradient(circle, #ffd58a 0%, #ff6b4a 70%)',
          boxShadow: '0 0 16px #ff6b4a',
        }}
      />
    </>
  );
}
