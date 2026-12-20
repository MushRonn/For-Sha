"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Letter } from "@/types/database";
import { LETTER } from "@/lib/content";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

export function Letter({ letter }: { letter: Letter | null }) {
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const hasLock = useRef(false);
  const content = letter?.content ?? LETTER.fallback;
  const paragraphs = content.split(/\n\s*\n/).filter(Boolean);

  const close = useCallback(() => setOpened(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && opened) setOpened(false);
    };

    if (opened && !hasLock.current) {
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
  }, [opened]);

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -20 }}
            transition={{ duration: reduce ? 0 : 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-full max-w-md aspect-[5/3] bg-ivory-deep border border-brown/20 rounded-sm flex items-center justify-center">
              <div className="absolute inset-x-8 top-1/2 h-px bg-brown/30" />
              <p className="font-hand text-2xl text-brown relative z-10 bg-ivory-deep px-4">
                {LETTER.envelopeLabel}
              </p>
            </div>
            <button
              onClick={() => setOpened(true)}
              className="mt-10 px-8 py-3 bg-charcoal text-ivory rounded-sm text-sm tracking-widest uppercase hover:bg-brown transition-colors"
            >
              {LETTER.openButton}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: "easeOut" }}
            className="bg-paper border border-brown/20 rounded-sm p-8 sm:p-12 max-h-[85vh] overflow-y-auto no-scrollbar"
          >
            <div className="letter-body font-serif text-xl sm:text-2xl text-charcoal/90">
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.6,
                    delay: reduce ? 0 : i * 0.25,
                  }}
                >
                  {p.replace(/\n/g, " ")}
                </motion.p>
              ))}
              <p className="mt-8 text-right font-hand text-xl text-brown italic">
                —
              </p>
            </div>
            <div className="mt-10 flex justify-end">
              <button
                onClick={close}
                aria-label="Close letter"
                className="text-sm text-brown hover:text-charcoal transition-colors"
              >
                {LETTER.closeButton}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
