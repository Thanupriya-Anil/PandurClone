import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";

export default function Loading() {
  return (
    <section className="py-24 sm:py-32" aria-live="polite" aria-busy="true">
      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-espresso/10 bg-coconut/40 p-10 text-center">
          <div
            className="h-10 w-10 animate-spin rounded-full border-4 border-golden border-t-caramel"
            aria-hidden="true"
          />
          <p className="mt-4 font-display text-lg font-semibold text-espresso">
            {siteContent.loading.label}
          </p>
          <div className="mt-6 grid w-full grid-cols-3 gap-3">
            <div className="h-16 animate-pulse rounded-xl bg-espresso/10" />
            <div className="h-16 animate-pulse rounded-xl bg-espresso/10" />
            <div className="h-16 animate-pulse rounded-xl bg-espresso/10" />
          </div>
        </div>
      </Container>
    </section>
  );
}
