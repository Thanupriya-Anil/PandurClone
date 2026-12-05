import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  const eyebrowColor = tone === "light" ? "text-golden" : "text-[#9A3107]";
  const titleColor = tone === "light" ? "text-cream" : "text-espresso";
  const subtitleColor = tone === "light" ? "text-cream/85" : "text-espresso/80";

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow ? (
        <Reveal as="span" y={16} className={`text-xs font-bold uppercase tracking-[0.2em] ${eyebrowColor}`}>
          {eyebrow}
        </Reveal>
      ) : null}
      <SplitHeading
        text={title}
        as="h2"
        className={`font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}
      />
      {subtitle ? (
        <Reveal as="p" delay={0.12} y={24} className={`text-base leading-relaxed sm:text-lg ${subtitleColor}`}>
          {subtitle}
        </Reveal>
      ) : null}
    </div>
  );
}
