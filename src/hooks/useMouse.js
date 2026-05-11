import { useEffect, useRef } from 'react';

export function useMouse() {
  const pos = useRef({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const handler = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      pos.current.x = x;
      pos.current.y = y;
      pos.current.nx = (x / window.innerWidth) * 2 - 1;
      pos.current.ny = -((y / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('mousemove', handler, { passive: true });
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return pos.current;
}
