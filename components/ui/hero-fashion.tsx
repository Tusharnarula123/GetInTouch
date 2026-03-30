"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const CAPABILITIES = [
  "AI solutions",
  "Scalable systems",
  "DevOps excellence",
  "Secure infrastructure",
  "Custom software",
] as const;

export interface AboutShowcaseProps {
  companyName?: string;
  tagline?: string;
  imageSrc?: string;
  description: ReactNode;
}

export function AboutShowcase({
  companyName = "GetInTouch",
  tagline = "Technology services",
  imageSrc = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80",
  description,
}: AboutShowcaseProps) {
  return (
    <section className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="relative grid gap-8 overflow-x-hidden md:grid-cols-2">
          <div className="relative md:order-2">
            <div className="absolute -left-10 -top-10 -z-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
            <div className="absolute -bottom-6 -right-6 -z-10 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
            <img
              src={imageSrc}
              alt="Team collaboration"
              className="w-full rounded-2xl object-cover shadow-2xl brightness-[1.02]"
            />
          </div>
          <div className="flex flex-col justify-between md:order-1">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-emerald-600">
                  {tagline}
                </p>
                <h2 className="mt-2 text-5xl font-bold leading-tight tracking-tighter text-gray-900 md:text-7xl">
                  {companyName}
                </h2>
              </div>
              <ul className="mt-10 space-y-2 text-lg tracking-tight text-gray-900/90">
                {CAPABILITIES.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0.85 }}
                    whileHover={{
                      opacity: 1,
                      y: -3,
                      transition: { duration: 0.35, ease: "easeOut" },
                    }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <span className="cursor-default border-b border-transparent pb-0.5 transition-colors hover:border-emerald-600">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
              <div className="pt-10">
                <h3 className="text-2xl font-medium text-gray-900">
                  Why teams choose us
                </h3>
                <div className="max-w-md pt-4 text-lg tracking-tight text-gray-800">
                  {description}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
