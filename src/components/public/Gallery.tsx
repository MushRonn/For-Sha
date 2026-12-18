"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/types/database";

export function Gallery({ items }: { items: GalleryItem[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <p className="text-center text-charcoal/60 italic font-serif text-lg">
        The gallery is still being filled.
      </p>
    );
  }

  const current = index !== null ? items[index] : null;

  const prev = () =>
    setIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  const next = () => setIndex((i) => (i === null ? null : (i + 1) % items.length));

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {items.map((g, i) => (
          <motion.button
            key={g.id}
            type="button"
            onClick={() => setIndex(i)}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : i * 0.03 }}
            className="relative aspect-square bg-ivory-deep overflow-hidden group"
          >
            <Image
              src={g.image_url}
              alt={g.caption ?? ""}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/85 flex items-center justify-center p-4"
            onClick={() => setIndex(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/80 hover:text-ivory"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="relative max-w-4xl max-h-[80vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-auto">
                <Image
                  src={current.image_url}
                  alt={current.caption ?? ""}
                  width={1600}
                  height={1200}
                  className="max-h-[80vh] w-auto mx-auto object-contain"
                />
              </div>
              {current.caption && (
                <p className="text-center text-ivory/80 mt-4 text-sm italic">
                  {current.caption}
                </p>
              )}
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/80 hover:text-ivory"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
            <button
              onClick={() => setIndex(null)}
              aria-label="Close"
              className="absolute top-4 right-4 text-ivory/80 hover:text-ivory"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
