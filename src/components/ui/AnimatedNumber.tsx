import { useEffect, useRef, useState } from "react";
import { formatCompact, formatNumber } from "@/lib/utils";

interface Props {
  value: number;
  compact?: boolean;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export function AnimatedNumber({
  value,
  compact = false,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1100,
}: Props) {
  const [display, setDisplay] = useState(0);
  const raf = useRef<number>();

  useEffect(() => {
    const start = performance.now();
    const from = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (value - from) * eased);
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [value, duration]);

  const text = compact
    ? formatCompact(display)
    : decimals > 0
      ? display.toFixed(decimals)
      : formatNumber(Math.round(display));

  return (
    <span>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}
