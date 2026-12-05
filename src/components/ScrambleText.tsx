import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** How long the scramble runs before settling, in ms. */
  duration?: number;
}

/**
 * Cycles random uppercase characters for `duration` ms, progressively
 * locking in the real characters left-to-right, then settles on `text`.
 * Re-runs the scramble whenever `text` changes.
 */
export default function ScrambleText({
  text,
  className,
  duration = 500,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frame = useRef<number>();

  useEffect(() => {
    const start = performance.now();
    const length = text.length;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const settledCount = Math.floor(progress * length);

      let next = "";
      for (let i = 0; i < length; i++) {
        if (i < settledCount) {
          next += text[i];
        } else if (text[i] === " ") {
          next += " ";
        } else {
          next += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      setDisplay(next);

      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [text, duration]);

  return <span className={className}>{display}</span>;
}
