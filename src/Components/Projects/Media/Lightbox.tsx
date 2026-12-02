import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { GalleryImage } from "@/types";

interface LightboxProps {
  images: GalleryImage[];
  /** Index of the image being viewed, or null when closed. */
  index: number | null;
  onClose: () => void;
  onChange: (next: number) => void;
}

/** Full-screen enlarged view. Esc closes, ← / → navigate, click outside closes. */
export default function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index! + 1) % count);
      if (e.key === "ArrowLeft") onChange((index! - 1 + count) % count);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, index, count, onClose, onChange]);

  const image = open ? images[index!] : null;

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-[#B8860B]/60 bg-black/60 p-2 text-gold transition hover:bg-[#B8860B]/20"
          >
            <X className="h-5 w-5" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index! - 1 + count) % count);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#B8860B]/60 bg-black/60 p-2 text-gold transition hover:bg-[#B8860B]/20"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index! + 1) % count);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#B8860B]/60 bg-black/60 p-2 text-gold transition hover:bg-[#B8860B]/20"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="max-h-[80vh] max-w-full rounded-lg border border-[#B8860B]/50 object-contain shadow-gold-lg"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          />
          {(image.caption || count > 1) && (
            <p
              className="mt-4 text-center text-sm text-muted-foreground"
              onClick={(e) => e.stopPropagation()}
            >
              {image.caption}
              {count > 1 && (
                <span className="ml-3 text-gold">
                  {index! + 1} / {count}
                </span>
              )}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
