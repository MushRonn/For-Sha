"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WELCOME } from "@/lib/content";

export function Welcome() {
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.8;

  return (
    <section
      id="welcome"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden paper px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: dur, ease: "easeOut" }}
        className="text-center max-w-2xl"
      >
        <p className="font-serif text-sm tracking-[0.22em] uppercase text-brown mb-8">
          {WELCOME.eyebrow}
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light leading-tight text-charcoal">
          {WELCOME.heading}
        </h1>
        <p className="mt-8 text-charcoal-soft leading-relaxed max-w-md mx-auto">
          {WELCOME.subheading}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur, delay: reduce ? 0 : 0.6 }}
        className="mt-16 flex flex-col items-center gap-2"
      >
        <a
          href="#memories"
          className="inline-flex items-center gap-2 text-brown hover:text-charcoal transition-colors"
        >
          {WELCOME.cta}
          <span className="w-4 h-4 rotate-45 text-brown/60 group-hover:text-charcoal transition-transform group-hover:translate-y-1">
            ⟶
          </span>
        </a>
        <p className="text-[10px] uppercase tracking-widest text-charcoal-soft">
          {WELCOME.ctaHint}
        </p>
      </motion.div>
    </section>
  );
}
