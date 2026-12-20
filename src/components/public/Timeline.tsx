"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import type { TimelineEntry } from "@/types/database";
import { formatDate } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<TimelineEntry | null>(null);
  const hasLock = useRef(false);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    if (active && !hasLock.current) {
      lockScroll();
      hasLock.current = true;
      document.addEventListener("keydown", onKey);
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      if (hasLock.current) {
        unlockScroll();
        hasLock.current = false;
      }
    };
  }, [active, close]);

  if (entries.length === 0) {
    return (
      <p className="text-center text-charcoal-soft italic font-serif text-lg">
        The timeline is still being written.
      </p>
    );
  }

  return (
    <>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brown-soft/30 md:-translate-x-1/2" />
        <ul className="space-y-16">
          {entries.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={e.id}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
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
                <article>
                  <p className="text-xs tracking-widest uppercase text-charcoal-soft mb-1 font-sans">
                    {formatDate(e.date)}
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal mb-1 tracking-tight">
                    {e.title}
                  </h3>
                  {e.location && (
                    <p className="text-xs text-charcoal-soft mt-1">{e.location}</p>
                  )}
                  <p className="text-sm text-charcoal-soft mt-2 line-clamp-3 max-w-[36ch] md:max-w-none">
                    {e.description}
                  </p>
                  <button
                    onClick={() => setActive(e)}
                    className="mt-4 inline-flex items-center gap-1 text-xs text-brown hover:text-charcoal transition-colors underline-offset-4"
                  >
                    Read more
                    <span className="w-3 h-3 rotate-45 text-brown/60">⟶</span>
                  </button>
                </article>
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
            className="fixed inset-0 z-50 bg-charcoal/80 flex items-center justify-center p-4 md:p-6"
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 20, scale: reduce ? 1 : 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: reduce ? 0 : 20 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="bg-paper max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-sm p-6 md:p-10 relative"
              onClick={(ev) => ev.stopPropagation()}
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 text-charcoal-soft hover:text-charcoal transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-xs tracking-widest uppercase text-charcoal-soft mb-2 font-sans">
                {formatDate(active.date)}
              </p>
              <h3 className="font-serif text-3xl text-charcoal mb-3 tracking-tight">
                {active.title}
              </h3>
              {active.location && (
                <p className="text-sm text-charcoal-soft mb-5">{active.location}</p>
              )}
              {active.media_url && (
                <div className="relative w-full bg-ivory-deep overflow-hidden mb-5 rounded-sm">
                  {active.media_type === "video" ? (
                    <video
                      src={active.media_url}
                      controls
                      className="w-full h-auto object-cover max-h-[480px]"
                    />
                  ) : (
                    <Image
                      src={active.media_url}
                      alt={active.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-contain object-center max-h-[420px] w-full"
                    />
                  )}
                </div>
              )}
              <p className="text-charcoal/90 leading-relaxed whitespace-pre-line mb-4">
                {active.description}
              </p>
              {active.notes && (
                <p className="mt-4 text-sm italic text-charcoal-soft whitespace-pre-line">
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
