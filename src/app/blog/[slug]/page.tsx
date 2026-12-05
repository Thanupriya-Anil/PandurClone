import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

export function generateStaticParams() {
  return siteContent.blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = siteContent.blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    return {
      title: siteContent.notFound.heading,
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | ${siteContent.brand.name}`,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: post.image,
          width: 800,
          height: 480,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | ${siteContent.brand.name}`,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = siteContent.blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  const { blogPage } = siteContent;

  return (
    <article className="bg-cream py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-caramel hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{blogPage.backToBlogLabel}</span>
          </Link>

          <Reveal y={16} className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-espresso/70">
            <span className="rounded-full bg-coconut px-3.5 py-1 text-caramel">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{post.author}</span>
          </Reveal>

          <SplitHeading
            text={post.title}
            as="h1"
            immediate
            delay={0.08}
            className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-espresso sm:text-5xl"
          />

          <Reveal as="p" delay={0.16} className="mt-5 text-lg leading-relaxed text-espresso/85">
            {post.excerpt}
          </Reveal>

          <Reveal delay={0.2} className="mt-8 overflow-hidden rounded-2xl border border-espresso/12 shadow-card">
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={800}
              height={480}
              priority
              className="h-auto w-full object-cover"
            />
          </Reveal>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <Reveal key={section.heading} as="section" className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-espresso sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-espresso/85 sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-espresso/12 bg-coconut/55 p-7 shadow-soft sm:flex-row sm:items-center">
            <h2 className="font-display text-xl font-semibold text-espresso sm:text-2xl">
              {blogPage.relatedCtaHeading}
            </h2>
            <Button href="/franchises">{blogPage.relatedCtaLabel}</Button>
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
