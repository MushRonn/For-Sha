"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { PersonalNote } from "@/types/database";
import { formatDate } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

export function Notes({ notes }: { notes: PersonalNote[] }) {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const hasLock = useRef(false);

  useEffect(() => {
    const isOpen = openId !== null;
    if (isOpen && !hasLock.current) {
      lockScroll();
      hasLock.current = true;
    } else if (!isOpen && hasLock.current) {
      unlockScroll();
      hasLock.current = false;
    }
  }, [openId]);

  if (notes.length === 0) {
    return (
      <p className="text-center text-charcoal-soft italic font-serif text-lg">
        Some words are still finding their way out.
      </p>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {notes.map((n) => {
        const isOpen = openId === n.id;
        return (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 12 }}
            transition={{ duration: reduce ? 0 : 0.4 }}
            className="relative pl-4 border-l border-brown-soft/40"
          >
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
              <div>
                <p className="font-serif text-xl text-charcoal mb-1">{n.title}</p>
                {n.date && (
                  <p className="text-xs text-charcoal-soft">{formatDate(n.date)}</p>
                )}
              </div>
              <button
                onClick={() => setOpenId(isOpen ? null : n.id)}
                aria-expanded={isOpen}
                className="text-xs text-brown hover:text-charcoal transition-colors underline-offset-4 flex-shrink-0"
              >
                {isOpen ? "Collapse" : "Read"}
                <span className="ml-1 text-brown/60">
                  {isOpen ? "⟵" : "⟶"}
                </span>
              </button>
            </div>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.3 }}
                  className="mt-4 max-h-[85vh] overflow-y-auto no-scrollbar"
                >
                  <motion.p
                    initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.3 }}
                    className="text-charcoal/90 leading-relaxed whitespace-pre-line font-serif text-sm sm:text-base"
                  >
                    {n.content}
                  </motion.p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
