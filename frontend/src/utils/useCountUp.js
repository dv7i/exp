import { useEffect, useState, useRef } from "react";

// Animates a number counting up from 0 to `value` over `duration` ms.
export const useCountUp = (value, duration = 900) => {
  const [display, setDisplay] = useState(0);
  const frame = useRef(null);
  const startTime = useRef(null);
  const startValue = useRef(0);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    startTime.current = null;
    startValue.current = display;

    const step = (timestamp) => {
      if (startTime.current === null) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue.current + (value - startValue.current) * eased;
      setDisplay(current);
      if (progress < 1) {
        frame.current = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return Math.round(display);
};
