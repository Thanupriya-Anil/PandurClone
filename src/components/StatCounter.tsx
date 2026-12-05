import type { StatItem } from "@/data/content";
import { CountUp } from "@/components/motion/CountUp";

interface StatCounterProps {
  stat: StatItem;
}

function parseStatValue(raw: string): {
  numeric: number | null;
  decimals: number;
  suffix: string;
} {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { numeric: null, decimals: 0, suffix: "" };
  }
  const numStr = match[1];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    numeric: Number(numStr),
    decimals,
    suffix: match[2] ?? "",
  };
}

export function StatCounter({ stat }: StatCounterProps) {
  const parsed = parseStatValue(stat.value);

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-espresso/10 bg-cream p-6 shadow-soft">
      <div>
        <p className="font-display text-4xl font-bold tracking-tight text-caramel sm:text-5xl">
          {parsed.numeric !== null ? (
            <CountUp
              target={parsed.numeric}
              decimals={parsed.decimals}
              suffix={parsed.suffix}
            />
          ) : (
            stat.value
          )}
        </p>
        <p className="mt-2 text-base font-semibold text-espresso">{stat.label}</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-espresso/75">{stat.detail}</p>
    </div>
  );
}
