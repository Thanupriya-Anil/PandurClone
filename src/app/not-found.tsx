import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

export default function NotFound() {
  const { notFound } = siteContent;

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl rounded-2xl border border-espresso/12 bg-coconut/55 p-8 text-center shadow-card sm:p-12">
          <p className="font-display text-6xl font-bold text-caramel sm:text-7xl">
            {notFound.code}
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-espresso sm:text-4xl">
            {notFound.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-espresso/80 sm:text-lg">
            {notFound.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/">{notFound.homeLabel}</Button>
            <Button href="/products" variant="outline">
              {notFound.productsLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
