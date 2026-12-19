import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
  formatter?: (n: number) => string;
  className?: string;
  /** When true, always animates whenever value changes even if already in view */
  animateOnChange?: boolean;
}

export function AnimatedCounter({
  value,
  suffix = '',
  durationMs = 1100,
  formatter,
  className = '',
  animateOnChange = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: !animateOnChange, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState<number>(0);
  const previousValueRef = useRef<number>(0);

  useEffect(() => {
    if (!inView && !animateOnChange) return;
    if (reducedMotion) {
      setDisplay(value);
      previousValueRef.current = value;
      return;
    }

    const from = animateOnChange ? previousValueRef.current : 0;
    const to = value;
    if (from === to && animateOnChange) {
      setDisplay(to);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Smooth exponential ease-out
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        previousValueRef.current = to;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, inView, durationMs, reducedMotion, animateOnChange]);

  const text = formatter ? formatter(display) : `${display}${suffix}`;
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {text}
    </span>
  );
}
