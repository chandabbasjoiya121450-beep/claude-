import { motion } from "framer-motion";
import { scoreColor } from "@/lib/utils";

export function Progress({
  value,
  color,
  height = 6,
  delay = 0,
}: {
  value: number;
  color?: string;
  height?: number;
  delay?: number;
}) {
  const c = color ?? scoreColor(value);
  return (
    <div className="w-full overflow-hidden rounded-full bg-white/[0.06]" style={{ height }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${c}, ${c}cc)`, boxShadow: `0 0 12px ${c}55` }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, value)}%` }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
      />
    </div>
  );
}
