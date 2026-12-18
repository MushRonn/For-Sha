"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Letter } from "@/types/database";
import { DEFAULT_LETTER } from "@/lib/constants";

export function Letter({ letter }: { letter: Letter | null }) {
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const content = letter?.content ?? DEFAULT_LETTER;
  const paragraphs = content.split(/\n\s*\n/).filter(Boolean);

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
              <div className="absolute inset-x-8 top-1/2 h-px bg-brown/20" />
              <p className="font-hand text-2xl text-brown relative z-10 bg-ivory-deep px-4">
                For you
              </p>
            </div>
            <button
              onClick={() => setOpened(true)}
              className="mt-8 px-8 py-3 bg-charcoal text-ivory rounded-sm text-sm tracking-widest uppercase hover:bg-brown transition-colors"
            >
              Open the letter
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: "easeOut" }}
            className="bg-paper border border-brown/20 rounded-sm p-8 sm:p-12"
          >
            <div className="letter-body font-hand text-xl sm:text-2xl text-charcoal/90">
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
            </div>
            <div className="mt-10 flex justify-end">
              <button
                onClick={() => setOpened(false)}
                className="text-sm text-brown hover:text-charcoal transition-colors"
              >
                Close letter
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
