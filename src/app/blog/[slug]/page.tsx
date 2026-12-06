import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { siteContent } from "@/data/content";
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
          width: 1200,
          height: 750,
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

  const { blogPage, blogPosts } = siteContent;
  const siblings = blogPosts.filter((entry) => entry.slug !== post.slug);

  return (
    <article className="bg-cream pb-24 pt-32 md:pb-32 md:pt-44">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal y={14} className="flex flex-wrap items-center gap-3 text-eyebrow text-ash">
          <span className="text-red-deep">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.publishedAt}>{post.publishedDisplay || post.publishedAt}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </Reveal>

        <SplitHeading
          text={post.title}
          as="h1"
          immediate
          delay={0.08}
          className="text-display mt-5 font-display font-black text-ink"
        />

        <Reveal y={20} delay={0.16} className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[2rem] border border-ink/10">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </Reveal>

        <div className="mt-12 space-y-10">
          {post.sections.map((section) => (
            <Reveal key={section.heading} as="section" className="space-y-4">
              <h2 className="font-display text-2xl font-black text-ink md:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lead text-ash">
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="space-y-3 border-l-2 border-red-deep/40 pl-5 text-lead text-ash">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ))}

          {post.calloutQuote ? (
            <Reveal className="rounded-[2rem] bg-cocoa p-8 text-center md:p-10">
              <p className="font-display text-2xl font-black text-cream md:text-3xl">
                {post.calloutQuote}
              </p>
            </Reveal>
          ) : null}
        </div>

        {/* Keep reading */}
        <div className="mt-16 border-t border-ink/10 pt-12">
          <p className="text-eyebrow mb-6 text-ash">Keep reading</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {siblings.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group rounded-2xl border border-ink/10 bg-white/60 p-6 transition-colors hover:border-ink/30"
              >
                <p className="text-eyebrow text-red-deep">{item.category}</p>
                <h3 className="mt-2 font-display text-xl font-black text-ink group-hover:text-red-deep transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ash">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-red-deep hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{blogPage.backToBlogLabel}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
