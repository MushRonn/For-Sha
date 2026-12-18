"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { PersonalNote } from "@/types/database";
import { formatDate } from "@/lib/utils";

export function Notes({ notes }: { notes: PersonalNote[] }) {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);

  if (notes.length === 0) {
    return (
      <p className="text-center text-charcoal/60 italic font-serif text-lg">
        Some words are still finding their way out.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((n) => {
        const isOpen = openId === n.id;
        return (
          <motion.div
            key={n.id}
            layout
            className="bg-paper border border-brown/15 rounded-sm p-6 cursor-pointer min-h-[160px]"
            onClick={() => setOpenId(isOpen ? null : n.id)}
          >
            <p className="font-serif text-xl text-charcoal mb-1">{n.title}</p>
            {n.date && (
              <p className="text-xs text-brown/70 mb-3">{formatDate(n.date)}</p>
            )}
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.p
                  key="content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: reduce ? 0 : 0.3 }}
                  className="text-charcoal/80 leading-relaxed whitespace-pre-line font-hand text-lg"
                >
                  {n.content}
                </motion.p>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm italic text-brown/60"
                >
                  Tap to open
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
