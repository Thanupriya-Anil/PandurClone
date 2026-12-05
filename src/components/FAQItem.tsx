import { ChevronDown } from "lucide-react";
import type { FAQEntry } from "@/data/content";

interface FAQItemProps {
  faq: FAQEntry;
}

export function FAQItem({ faq }: FAQItemProps) {
  return (
    <details className="group rounded-2xl border border-espresso/12 bg-cream p-5 shadow-soft transition-colors open:bg-coconut/45 sm:p-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left font-display text-lg font-semibold text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel sm:text-xl [&::-webkit-details-marker]:hidden">
        <span>{faq.question}</span>
        <ChevronDown
          className="h-5 w-5 shrink-0 text-caramel transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <p className="mt-3 border-t border-espresso/10 pt-3 text-sm leading-relaxed text-espresso/80 sm:text-base">
        {faq.answer}
      </p>
    </details>
  );
}
