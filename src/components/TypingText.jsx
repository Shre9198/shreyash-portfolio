import { useEffect, useRef, useState } from 'react';

export default function TypingText({ words, speed = 90, pause = 1400 }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);
  const pauseTimer = useRef();

  useEffect(() => {
    if (!words.length) return undefined;

    const cur = words[i % words.length];
    const timer = setTimeout(() => {
      if (!del) {
        const next = cur.slice(0, text.length + 1);
        setText(next);
        if (next === cur) {
          pauseTimer.current = setTimeout(() => setDel(true), pause);
        }
      } else {
        const next = cur.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDel(false);
          setI((v) => v + 1);
        }
      }
    }, del ? speed / 2 : speed);

    return () => {
      clearTimeout(timer);
      clearTimeout(pauseTimer.current);
    };
  }, [text, del, i, words, speed, pause]);

  return (
    <span className="font-mono">
      <span className="text-gradient">{text}</span>
      <span className="inline-block w-[2px] h-[1em] align-middle ml-1 bg-amber-400 animate-pulse" />
    </span>
  );
}
