"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Final() {
  const reduce = useReducedMotion();
  return (
    <section
      id="final"
      className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center paper"
    >
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 0.7 }}
        className="max-w-xl"
      >
        <p className="font-serif text-3xl sm:text-4xl font-light leading-relaxed text-charcoal">
          Some people become part of our story, even when they aren&apos;t part
          of our everyday lives anymore.
        </p>
        <p className="mt-6 font-serif text-xl text-brown">
          Thank you for being part of mine.
        </p>
      </motion.div>
    </section>
  );
}
