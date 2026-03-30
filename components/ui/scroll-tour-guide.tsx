"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";

type TourStop = {
  /** Cumulative scroll progress threshold (0–1) */
  until: number;
  title: string;
  body: string;
};

const STOPS: TourStop[] = [
  {
    until: 0.13,
    title: "Hey there",
    body: "I’ll float alongside you. Scroll to see AI, cloud, apps, and how we work.",
  },
  {
    until: 0.32,
    title: "Innovation",
    body: "This is where we spell out velocity: agents, platforms, and shipping with clarity.",
  },
  {
    until: 0.52,
    title: "Core services",
    body: "Peek at the carousel — web, agentic AI, cloud, mobile, and security under one roof.",
  },
  {
    until: 0.72,
    title: "How we think",
    body: "Breadth on purpose: reliable systems, compliant delivery, and software you can own.",
  },
  {
    until: 1.01,
    title: "Next step",
    body: "When it clicks, hit Get started or Contact — we’re easy to reach from here.",
  },
];

/**
 * Vertical path only — guide stays in the right gutter so it does not sit
 * over centered headlines and body copy (typical max-width layouts).
 */
const PATH_T = [0, 0.16, 0.33, 0.5, 0.62, 0.78, 1];
const PATH_TOP_PCT = [14, 22, 38, 48, 56, 68, 82];

function messageForProgress(p: number): TourStop {
  for (const stop of STOPS) {
    if (p < stop.until) return stop;
  }
  return STOPS[STOPS.length - 1];
}

function TourDrone({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-14 w-14", className)} aria-hidden>
      {/* Soft shadow under craft */}
      <div className="absolute -bottom-1 left-1/2 h-2 w-10 -translate-x-1/2 rounded-[100%] bg-gray-900/10 blur-sm" />
      <svg
        viewBox="0 0 64 64"
        className="relative z-[1] h-full w-full drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Arms */}
        <path
          d="M12 32h40"
          stroke="#374151"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M32 20v24"
          stroke="#374151"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Body */}
        <ellipse cx="32" cy="32" rx="9" ry="7" fill="#111827" />
        <ellipse cx="32" cy="30" rx="5" ry="3.5" fill="#4b5563" />
        {/* Status LED */}
        <circle cx="32" cy="29" r="1.2" fill="#22c55e" className="animate-pulse" />
        {/* Rotor hubs + blades (CSS spin) */}
        {[
          [12, 12],
          [52, 12],
          [12, 52],
          [52, 52],
        ].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <circle r="3.5" fill="#1f2937" stroke="#374151" strokeWidth="1" />
            <g className="drone-rotor-spin">
              <ellipse rx="10" ry="2" fill="#9ca3af" opacity="0.55" />
              <ellipse
                rx="2"
                ry="10"
                fill="#9ca3af"
                opacity="0.35"
                transform="rotate(90)"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ScrollTourGuide() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [stop, setStop] = useState(STOPS[0]);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const rawTop = useTransform(
    scrollYProgress,
    PATH_T,
    PATH_TOP_PCT.map((v) => `${v}%`),
  );

  const springConfig = { stiffness: 38, damping: 26, mass: 0.9 };
  const top = useSpring(
    rawTop,
    reduceMotion ? { stiffness: 500, damping: 50 } : springConfig,
  );

  const bob = useTransform(scrollYProgress, [0, 0.5, 1], [-4, 5, -3]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStop(messageForProgress(p));
  });

  useEffect(() => {
    setStop(messageForProgress(scrollYProgress.get()));
  }, [scrollYProgress]);

  if (reduceMotion) {
    return (
      <div
        className="pointer-events-none fixed bottom-6 right-4 z-[24] hidden max-w-[200px] rounded-2xl border border-border/80 bg-background/85 p-3 text-left text-xs shadow-md backdrop-blur-xl md:block"
        role="note"
      >
        <p className="font-semibold text-foreground">{stop.title}</p>
        <p className="mt-1 text-muted-foreground">{stop.body}</p>
      </div>
    );
  }

  return (
    <motion.div
      className="pointer-events-none fixed right-[max(0.5rem,env(safe-area-inset-right))] z-[24] hidden md:block"
      style={{ top }}
      aria-hidden
    >
      <motion.div
        className="-translate-y-1/2 pr-0.5"
        style={reduceMotion ? undefined : { y: bob }}
      >
        {/* Drone on the viewport edge; bubble grows left into the margin only */}
        <div className="flex flex-row-reverse items-start gap-1.5">
          <TourDrone className="shrink-0 scale-[0.72]" />
          <motion.div
            key={stop.title}
            initial={{ opacity: 0, scale: 0.96, x: 8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className={cn(
              "relative max-w-[11rem] rounded-xl border border-gray-200/70 bg-white/78 px-2.5 py-2 text-left shadow-md backdrop-blur-xl",
              "ring-1 ring-black/[0.03]",
              "lg:max-w-[13rem]",
            )}
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
              {stop.title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-gray-700">
              {stop.body}
            </p>
            <div
              className="absolute right-[-5px] top-1/2 z-0 h-2 w-2 -translate-y-1/2 rotate-45 border border-gray-200/70 border-l-0 border-t-0 bg-white/78"
              aria-hidden
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
