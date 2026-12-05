import type { StatItem } from "@/data/content";

interface StatCounterProps {
  stat: StatItem;
}

export function StatCounter({ stat }: StatCounterProps) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-espresso/10 bg-cream p-6 shadow-soft">
      <div>
        <p className="font-display text-4xl font-bold tracking-tight text-caramel sm:text-5xl">
          {stat.value}
        </p>
        <p className="mt-2 text-base font-semibold text-espresso">{stat.label}</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-espresso/75">{stat.detail}</p>
    </div>
  );
}
