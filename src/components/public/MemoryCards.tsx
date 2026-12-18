"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { Memory } from "@/types/database";
import { formatDate } from "@/lib/utils";

const categoryLabel: Record<string, string> = {
  little_things: "Little things",
  conversations: "Conversations",
  personality: "Her personality",
  funny_moments: "Funny moments",
  appreciated: "Things I appreciated",
  still_remember: "Moments I still remember",
};

export function MemoryCards({ memories }: { memories: Memory[] }) {
  const reduce = useReducedMotion();

  if (memories.length === 0) {
    return (
      <p className="text-center text-charcoal/60 italic font-serif text-lg">
        Some memories are still being written.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {memories.map((m, i) => (
        <motion.article
          key={m.id}
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.06 }}
          className="bg-paper border border-brown/15 rounded-sm overflow-hidden"
        >
          {m.image_url && (
            <div className="relative aspect-[4/3] bg-ivory-deep">
              <Image
                src={m.image_url}
                alt={m.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="p-6">
            {m.category && (
              <p className="text-xs tracking-widest uppercase text-rose mb-2">
                {categoryLabel[m.category] ?? m.category}
              </p>
            )}
            <h3 className="font-serif text-2xl text-charcoal mb-2">{m.title}</h3>
            {m.date && (
              <p className="text-xs text-brown/70 mb-3">{formatDate(m.date)}</p>
            )}
            <p className="text-sm leading-relaxed text-charcoal/80">
              {m.description}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
