'use client';

import { useEffect, useState, useRef } from 'react';

interface UseAnimatedCounterOptions {
  end: number;
  duration?: number;
  isDecimal?: boolean;
  shouldStart?: boolean;
}

export function useAnimatedCounter({ end, duration = 2000, isDecimal = false, shouldStart = false }: UseAnimatedCounterOptions) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;
      setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration, isDecimal, shouldStart]);

  return count;
}
