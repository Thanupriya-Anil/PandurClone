import { MapPin } from "lucide-react";
import type { MarketRegion } from "@/data/content";

interface MarketCardProps {
  market: MarketRegion;
}

export function MarketCard({ market }: MarketCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-espresso/10 bg-cream p-6 shadow-soft transition-shadow duration-200 hover:shadow-card">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-coconut text-caramel">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="rounded-full bg-espresso/5 px-3 py-1 text-xs font-semibold text-espresso/80">
            {market.leadTime}
          </span>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-espresso">
          {market.region}
        </h3>
        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-caramel">
          {market.channels}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-espresso/80">
          {market.description}
        </p>
      </div>
    </article>
  );
}
