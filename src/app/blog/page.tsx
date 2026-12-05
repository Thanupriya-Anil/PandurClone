import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

export const metadata: Metadata = {
  title: siteContent.blogPage.metadata.title,
  description: siteContent.blogPage.metadata.description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `${siteContent.blogPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.blogPage.metadata.description,
    url: "/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.blogPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.blogPage.metadata.description,
  },
};

export default function BlogPage() {
  const { blogPage, blogPosts } = siteContent;

  return (
    <>
      <section className="bg-cardamom/35 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Reveal as="span" y={16} className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9A3107]">
              {blogPage.eyebrow}
            </Reveal>
            <SplitHeading
              text={blogPage.heading}
              as="h1"
              immediate
              delay={0.08}
              className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-espresso sm:text-5xl lg:text-6xl"
            />
            <Reveal as="p" delay={0.18} className="mt-5 text-lg leading-relaxed text-espresso/85">
              {blogPage.subheading}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <StaggerReveal className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                data-cursor="View"
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/12 bg-white/80 shadow-soft transition-shadow duration-200 hover:shadow-card"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[5/3] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={800}
                    height={480}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-espresso/70">
                      <span className="rounded-full bg-coconut px-3 py-1 text-caramel">
                        {post.category}
                      </span>
                      <span>{post.publishedAt}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-espresso">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="rounded hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-espresso/80 sm:text-base">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-espresso/10 pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 rounded text-sm font-semibold text-caramel hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                    >
                      <span>{blogPage.readMoreLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>
    </>
  );
}
