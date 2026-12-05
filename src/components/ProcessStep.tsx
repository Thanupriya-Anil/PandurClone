import type { ProcessStepItem } from "@/data/content";

interface ProcessStepProps {
  item: ProcessStepItem;
}

export function ProcessStep({ item }: ProcessStepProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-cream p-6 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-full bg-caramel px-3 font-display text-sm font-bold text-cream">
          {item.step}
        </span>
        <span className="h-px flex-1 bg-espresso/15" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold text-espresso">
        {item.title}
      </h3>
      <p className="mt-1 text-sm font-semibold text-caramel">{item.summary}</p>
      <p className="mt-3 text-sm leading-relaxed text-espresso/80">{item.detail}</p>
    </article>
  );
}
