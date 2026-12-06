import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/data/content";
import { BittenCookieDoodle } from "@/components/BittenCookieDoodle";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";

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
      {/* 0. Cream Hero with Cookie Doodles */}
      <section className="relative overflow-hidden bg-cream px-6 pb-20 pt-36 md:pb-28 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,var(--color-cream-deep)_0%,transparent_62%)]"
        />
        <span
          aria-hidden="true"
          className="animate-footer-drift pointer-events-none absolute left-[4%] top-[30%] h-16 w-16 text-ink/10"
          style={{ animationDelay: "0s" }}
        >
          <BittenCookieDoodle className="h-full w-full" />
        </span>
        <span
          aria-hidden="true"
          className="animate-footer-drift pointer-events-none absolute right-[8%] top-[24%] h-24 w-24 text-ink/10"
          style={{ animationDelay: "-3.2s" }}
        >
          <BittenCookieDoodle className="h-full w-full" />
        </span>
        <span
          aria-hidden="true"
          className="animate-footer-drift pointer-events-none absolute bottom-[14%] right-[22%] h-12 w-12 text-ink/10"
          style={{ animationDelay: "-5.6s" }}
        >
          <BittenCookieDoodle className="h-full w-full" />
        </span>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <SplitHeading
            text={blogPage.heading}
            as="h1"
            immediate
            className="text-display font-display font-black text-ink"
          />
          <Reveal as="p" y={18} delay={0.18} className="text-lead mx-auto mt-6 max-w-2xl text-ash">
            {blogPage.subheading}
          </Reveal>
        </div>
      </section>

      {/* 1. Editorial 3-Column Blog Grid */}
      <section className="relative bg-cream px-6 pb-24 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <Reveal key={post.slug} y={24} delay={idx * 0.08} className="h-full">
              <TiltCard maxTilt={5} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  data-cursor-label="Read"
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/12 bg-white/50 transition-colors hover:border-ink/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-deep"
                >
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-cream/10">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <SpotlightCard rx={0} className="flex flex-1 flex-col p-8">
                    <p className="text-eyebrow text-red-deep">{post.category}</p>
                    <h2 className="mt-4 font-display text-2xl font-black leading-tight text-ink">
                      <span className="relative inline-block">
                        {post.title}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-red-deep transition-transform duration-500 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100"
                        />
                      </span>
                    </h2>
                    <p className="mt-3 flex-1 text-ash">{post.excerpt}</p>
                    <p className="text-eyebrow mt-6 text-ash">
                      <time dateTime={post.publishedAt}>
                        {post.publishedDisplay || post.publishedAt}
                      </time>{" "}
                      · {post.readTime}
                    </p>
                  </SpotlightCard>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal y={20} delay={0.15}>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-ash">
            {blogPage.sampleFootnote}
          </p>
        </Reveal>
      </section>
    </>
  );
}
