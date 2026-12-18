"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import type { TimelineEntry } from "@/types/database";
import { formatDate } from "@/lib/utils";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<TimelineEntry | null>(null);

  if (entries.length === 0) {
    return (
      <p className="text-center text-charcoal/60 italic font-serif text-lg">
        The timeline is still being written.
      </p>
    );
  }

  return (
    <>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brown/25 md:-translate-x-1/2" />
        <ul className="space-y-12">
          {entries.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={e.id}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: reduce ? 0 : 0.5 }}
                className={`relative pl-12 md:pl-0 md:w-1/2 ${
                  left ? "md:pr-10 md:text-right" : "md:ml-auto md:pl-10"
                }`}
              >
                <span
                  className={`absolute top-2 w-2 h-2 rounded-full bg-brown -translate-x-1/2 ${
                    left
                      ? "left-4 md:left-auto md:right-[-4px]"
                      : "left-4 md:left-[-4px]"
                  }`}
                />
                <button onClick={() => setActive(e)} className="text-left w-full group">
                  <p className="text-xs tracking-widest uppercase text-rose mb-1">
                    {formatDate(e.date)}
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-brown transition-colors">
                    {e.title}
                  </h3>
                  {e.location && (
                    <p className="text-xs text-brown/70 mt-1">{e.location}</p>
                  )}
                  <p className="text-sm text-charcoal/70 mt-2 line-clamp-3">
                    {e.description}
                  </p>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/70 flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 20, scale: reduce ? 1 : 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: reduce ? 0 : 20 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="bg-paper max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-sm p-8 relative"
              onClick={(ev) => ev.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute top-4 right-4 text-charcoal/60 hover:text-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-xs tracking-widest uppercase text-rose mb-2">
                {formatDate(active.date)}
              </p>
              <h3 className="font-serif text-3xl text-charcoal mb-1">
                {active.title}
              </h3>
              {active.location && (
                <p className="text-sm text-brown/70 mb-4">{active.location}</p>
              )}
              {active.media_url && (
                <div className="relative aspect-video bg-ivory-deep mb-4 overflow-hidden rounded-sm">
                  {active.media_type === "video" ? (
                    <video
                      src={active.media_url}
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={active.media_url}
                      alt={active.title}
                      fill
                      sizes="672px"
                      className="object-cover"
                    />
                  )}
                </div>
              )}
              <p className="text-charcoal/80 leading-relaxed whitespace-pre-line">
                {active.description}
              </p>
              {active.notes && (
                <p className="mt-4 text-sm italic text-brown/80">
                  {active.notes}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
