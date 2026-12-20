"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/types/database";

export function Gallery({ items }: { items: GalleryItem[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const current = index !== null ? items[index] : null;

  const open = useCallback(
    (i: number) => {
      setIndex(i);
    },
    []
  );
  const close = useCallback(() => {
    setIndex(null);
  }, []);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setIndex((i) => (i === null ? null : (i + delta + items.length) % items.length));
    },
    [index, items.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!current) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
    };
    if (current) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        const closeBtn = document.querySelector('[aria-label="Close gallery"]') as HTMLElement | null;
        closeBtn?.focus?.();
      });
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus?.();
      triggerRef.current = null;
    };
  }, [current, close, go]);

  if (items.length === 0) {
    return (
      <p className="text-center text-charcoal-soft italic font-serif text-lg">
        The gallery is still being filled.
      </p>
    );
  }

  return (
    <>
      <div className="gallery-columns">
        {items.map((g, i) => (
          <div key={g.id} className="gallery-item">
            <motion.button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget as HTMLElement;
                open(i);
              }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : i * 0.03 }}
              className="w-full"
            >
              <Image
                src={g.image_url}
                alt={g.caption ?? ""}
                width={400}
                height={300}
                className="w-full h-auto block"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
                decoding="async"
              />
            </motion.button>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/85 flex items-center justify-center p-4 md:p-6"
            onClick={close}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/80 hover:text-ivory transition-colors hidden md:flex"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="relative max-w-4xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full">
                <Image
                  src={current.image_url}
                  alt={current.caption ?? ""}
                  width={1200}
                  height={800}
                  className="max-h-[85vh] w-auto mx-auto object-contain block"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {current.caption && (
                <p className="text-center text-ivory/80 mt-5 text-sm italic">
                  {current.caption}
                </p>
              )}
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/80 hover:text-ivory transition-colors hidden md:flex"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
            <button
              onClick={close}
              aria-label="Close gallery"
              className="absolute top-4 right-4 text-ivory/80 hover:text-ivory transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
