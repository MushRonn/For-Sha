"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/types/database";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

export function Gallery({ items }: { items: GalleryItem[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const hasLock = useRef(false);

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
    if (current && !hasLock.current) {
      lockScroll();
      hasLock.current = true;
      document.addEventListener("keydown", onKey);
      requestAnimationFrame(() => {
        const closeBtn = document.querySelector('[aria-label="Close gallery"]') as HTMLElement | null;
        closeBtn?.focus?.();
      });
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      if (hasLock.current) {
        unlockScroll();
        hasLock.current = false;
      }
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

  const dur = reduce ? 0 : 0.5;

  return (
    <>
      <div className="gallery-columns">
        {items.map((g, i) => (
          <div key={g.id} className="gallery-item overflow-hidden">
            <motion.button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget as HTMLElement;
                open(i);
              }}
              whileHover={reduce ? {} : { scale: 1.03 }}
              whileTap={reduce ? {} : { scale: 0.97 }}
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: dur,
                delay: reduce ? 0 : i * 0.04,
                ease: "easeOut",
              }}
              className="w-full"
              aria-label={g.caption ? `Open ${g.caption}` : "Open photograph"}
            >
              <Image
                src={g.image_url}
                alt={g.caption ?? ""}
                width={400}
                height={300}
                className="w-full h-auto block transition-all duration-300 ease-out hover:brightness-[1.06] hover:contrast-[1.06]"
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
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="fixed inset-0 z-50 bg-black/88 flex items-center justify-center p-4 md:p-6"
            onClick={close}
          >
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous photograph"
              whileHover={reduce ? {} : { scale: 1.05 }}
              whileTap={reduce ? {} : { scale: 0.95 }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e8e2d6]/90 hover:text-[#f7f3ea] transition-all duration-200 hidden md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8a894]"
            >
              <ChevronLeft className="w-8 h-8" />
            </motion.button>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{
                duration: reduce ? 0 : 0.35,
                ease: "easeOut",
              }}
              className="relative max-w-4xl max-h-[88vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full">
                <Image
                  src={current.image_url}
                  alt={current.caption ?? ""}
                  width={1200}
                  height={800}
                  className="max-h-[88vh] w-auto mx-auto object-contain block"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {current.caption && (
                <motion.p
                  initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 0.1 }}
                  className="text-center text-[#e8e2d6]/80 mt-6 text-sm italic font-serif"
                >
                  {current.caption}
                </motion.p>
              )}
            </motion.div>
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next photograph"
              whileHover={reduce ? {} : { scale: 1.05 }}
              whileTap={reduce ? {} : { scale: 0.95 }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#e8e2d6]/90 hover:text-[#f7f3ea] transition-all duration-200 hidden md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8a894]"
            >
              <ChevronRight className="w-8 h-8" />
            </motion.button>
            <motion.button
              onClick={close}
              aria-label="Close gallery"
              whileHover={reduce ? {} : { scale: 1.05 }}
              whileTap={reduce ? {} : { scale: 0.95 }}
              className="absolute top-4 right-4 text-[#e8e2d6]/80 hover:text-[#f7f3ea] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8a894]"
            >
              <X className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
