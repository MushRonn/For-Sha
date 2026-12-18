"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { Memory } from "@/types/database";
import { formatDate } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/content";

export function Memories({ memories }: { memories: Memory[] }) {
  const reduce = useReducedMotion();

  if (memories.length === 0) {
    return (
      <p className="text-center text-charcoal-soft italic font-serif text-lg">
        Some memories are still being written.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto divide-y divide-brown-soft/30">
      {memories.map((m, i) => (
        <motion.article
          key={m.id}
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : i * 0.08 }}
          className="py-12 md:py-16 text-left"
        >
          <div className="grid md:grid-cols-12 gap-x-8 gap-y-6 items-start">
            {m.category && (
                <span
                  className="md:col-span-2 text-[10px] uppercase tracking-widest text-charcoal-soft font-sans mt-1 md:mt-0"
                >
                {CATEGORY_LABELS[m.category] ?? m.category}
              </span>
            )}
            <div className="md:col-span-10 md:col-start-3">
              {m.image_url && (
                <figure className="relative w-full mb-6 bg-ivory-deep overflow-hidden">
                  <Image
                    src={m.image_url}
                    alt={m.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-contain object-center max-h-[420px] w-full"
                  />
                </figure>
              )}
              <h3 className="font-serif text-3xl sm:text-4xl text-charcoal mb-2 tracking-tight">
                {m.title}
              </h3>
              {m.date && (
                <p className="text-xs text-charcoal-soft mb-3">
                  {formatDate(m.date)}
                </p>
              )}
              <p className="text-sm sm:text-base leading-relaxed text-charcoal/90 max-w-none">
                {m.description}
              </p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
