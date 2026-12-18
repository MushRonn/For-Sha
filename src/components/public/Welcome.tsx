"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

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
        <p className="font-serif text-sm tracking-[0.3em] uppercase text-brown/70 mb-8">
          A quiet letter
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light leading-tight text-charcoal">
          Some memories
          <br />
          never really leave.
        </h1>
        <p className="mt-8 text-charcoal/70 leading-relaxed max-w-md mx-auto">
          A small collection of moments, gratitude, and things I never quite
          found the words to say.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur, delay: reduce ? 0 : 0.6 }}
        className="mt-16"
      >
        <a
          href="#memories"
          className="group inline-flex flex-col items-center gap-3 text-brown hover:text-charcoal transition-colors"
        >
          <span className="text-sm tracking-widest uppercase">Open the memories</span>
          <span className="w-px h-10 bg-brown/40 group-hover:bg-charcoal transition-colors" />
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
