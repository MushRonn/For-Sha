"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SECTIONS } from "@/lib/content";

export function Final() {
  const reduce = useReducedMotion();
  return (
    <section id="final" className="min-h-[60vh] flex flex-col items-center justify-center px-6 paper">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 0.7 }}
        className="max-w-xl"
      >
        <p className="font-serif text-3xl sm:text-4xl font-light leading-relaxed text-charcoal">
          {SECTIONS.final.lineOne}
        </p>
        <p className="mt-6 font-serif text-xl text-brown">
          {SECTIONS.final.lineTwo}
        </p>
      </motion.div>
    </section>
  );
}
