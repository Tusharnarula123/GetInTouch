"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface GrowthHeroSectionProps {
  title: React.ReactNode;
  description1: string;
  description2: string;
  images: [string, string, string, string];
  cta: { text: string; href: string };
  brandName?: string;
  className?: string;
}

// --- Animated counter ---
function CountUp({
  end,
  suffix = "",
  duration = 1.8,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// --- Horizontal marquee ticker ---
const TECH_TAGS = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "LangChain",
  "OpenAI",
  "AWS",
  "GCP",
  "Terraform",
  "Kubernetes",
  "Docker",
  "PostgreSQL",
  "Redis",
  "GraphQL",
  "REST APIs",
  "CI/CD",
  "Zero-Trust",
];

function Marquee() {
  const items = [...TECH_TAGS, ...TECH_TAGS]; // duplicate for seamless loop
  return (
    <div className="relative w-full overflow-hidden py-3" aria-hidden>
      {/* fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <motion.ul
        className="flex gap-4 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 22, repeat: Infinity }}
        style={{ willChange: "transform" }}
      >
        {items.map((tag, i) => (
          <li
            key={i}
            className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm"
          >
            {tag}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

// --- Word-by-word title animation ---
function AnimatedTitle({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // If children is a JSX element (with <br/>), render it directly with fade-up
  return (
    <motion.h1
      ref={ref}
      className="mb-6 max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
    >
      {children}
    </motion.h1>
  );
}

const STATS = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 40, suffix: "+", label: "Happy clients" },
  { value: 99, suffix: "%", label: "Uptime SLA" },
];

export function GrowthHeroSection({
  title,
  description1,
  description2,
  images,
  cta,
  brandName,
  className,
}: GrowthHeroSectionProps) {
  const imageVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.55,
        delay: i * 0.12,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section className={cn("w-full bg-background text-foreground antialiased", className)}>
      <div className="relative container mx-auto flex min-h-[85svh] flex-col items-center justify-center px-4 py-20 text-center md:py-28">
        {brandName && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute top-8 text-lg font-medium tracking-wide text-muted-foreground"
          >
            {brandName}
          </motion.div>
        )}

        {/* Images row */}
        <motion.div
          className="mb-10 flex items-end justify-center gap-3 sm:gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          aria-label="Technology capabilities"
        >
          {images.map((src, index) => (
            <motion.div
              key={src}
              custom={index}
              variants={imageVariants}
              className="group relative overflow-hidden rounded-lg shadow-md"
            >
              <img
                src={src}
                alt={`Capability ${index + 1}`}
                className="h-auto max-h-[100px] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-105 sm:max-h-[120px]"
              />
              <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-black/10" />
            </motion.div>
          ))}
        </motion.div>

        {/* Title */}
        <AnimatedTitle>{title}</AnimatedTitle>

        {/* Description */}
        <motion.div
          className="max-w-3xl space-y-4 text-base text-muted-foreground md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p>{description1}</p>
          <p>{description2}</p>
        </motion.div>

        {/* Stat counters */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-bold tabular-nums text-foreground md:text-4xl">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          className="my-10 h-px w-24 rounded-full bg-gradient-to-r from-emerald-400 to-blue-400"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        />

        {/* CTA link */}
        <motion.a
          href={cta.href}
          className="group relative inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          aria-label={cta.text}
        >
          {cta.text}
          <motion.span
            className="inline-block"
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            →
          </motion.span>
          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
        </motion.a>

        {/* Tech marquee */}
        <div className="mt-14 w-full max-w-3xl">
          <Marquee />
        </div>
      </div>
    </section>
  );
}
