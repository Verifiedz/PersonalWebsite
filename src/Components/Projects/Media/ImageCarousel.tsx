import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

import type { GalleryImage } from "@/types";
import Lightbox from "./Lightbox";

/** How many cards are visible on each side of the front card. */
const VISIBLE_SIDE = 3;

/**
 * Signed distance of card `i` from the front card on a circular track, so the
 * stack behaves like a wheel: going past the last card wraps to the first.
 */
function wheelOffset(i: number, active: number, count: number): number {
  const half = Math.floor(count / 2);
  return ((i - active + count + half) % count) - half;
}

/**
 * Stacked "coverflow" gallery. The front card faces the viewer and pops out of
 * the page; the others fan out left and right, tilted and scaled down. Click a
 * side card (or use the arrows / ← → keys / swipe) to bring it to the front.
 * Click the front card to open the enlarged lightbox.
 */
export default function ImageCarousel({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const count = images.length;

  const go = useCallback(
    (delta: number) => setActive((a) => (a + delta + count) % count),
    [count],
  );

  if (count === 0) return null;

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 220, damping: 26, mass: 0.9 };

  return (
    <div className="overflow-x-clip">
      <div
        className="relative mx-auto h-[300px] w-full select-none outline-none sm:h-[420px]"
        style={{ perspective: "1400px" }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project images"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "Enter") setLightbox(active);
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
          onPanEnd={(_, info) => {
            if (info.offset.x < -50) go(1);
            else if (info.offset.x > 50) go(-1);
          }}
        >
          {images.map((image, i) => {
            const offset = wheelOffset(i, active, count);
            const abs = Math.abs(offset);
            const isActive = offset === 0;
            const hidden = abs > VISIBLE_SIDE;

            return (
              <div
                key={image.src}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                style={{ transformStyle: "preserve-3d", zIndex: 20 - abs }}
              >
                <motion.button
                  type="button"
                  aria-label={
                    isActive ? `Enlarge image: ${image.alt}` : `Show image: ${image.alt}`
                  }
                  aria-hidden={hidden}
                  tabIndex={hidden ? -1 : 0}
                  onClick={() => (isActive ? setLightbox(i) : setActive(i))}
                  initial={false}
                  animate={{
                    x: `${offset * 54}%`,
                    z: isActive ? 70 : -abs * 90,
                    rotateY: isActive ? 0 : -Math.sign(offset) * 38,
                    scale: isActive ? 1 : 1 - abs * 0.09,
                    opacity: hidden ? 0 : 1 - abs * 0.18,
                  }}
                  whileHover={
                    hidden || reduceMotion
                      ? undefined
                      : isActive
                        ? { scale: 1.03 }
                        : { y: -14, filter: "brightness(1.15)" }
                  }
                  transition={spring}
                  className={`group relative aspect-[16/10] w-[58%] max-w-[520px] overflow-hidden rounded-xl border bg-zinc-950 ${
                    hidden ? "pointer-events-none" : "pointer-events-auto"
                  } ${
                    isActive
                      ? "cursor-zoom-in border-[#B8860B] shadow-[0_30px_80px_-15px_rgba(184,134,11,0.45),0_0_0_1px_rgba(184,134,11,0.4)]"
                      : "cursor-pointer border-[#B8860B]/40 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    draggable={false}
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                  {isActive && (
                    <span className="absolute right-3 top-3 rounded-full border border-[#B8860B]/60 bg-black/60 p-1.5 text-gold opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  )}
                  {!isActive && <span className="absolute inset-0 bg-black/35" />}
                </motion.button>
              </div>
            );
          })}
        </motion.div>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => go(-1)}
              className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-[#B8860B]/60 bg-black/60 p-2 text-gold backdrop-blur transition hover:bg-[#B8860B]/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => go(1)}
              className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-[#B8860B]/60 bg-black/60 p-2 text-gold backdrop-blur transition hover:bg-[#B8860B]/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Caption + position dots */}
      <div className="mt-4 text-center">
        {images[active].caption && (
          <p className="text-sm text-muted-foreground">{images[active].caption}</p>
        )}
        {count > 1 && (
          <div className="mt-3 flex justify-center gap-2" role="tablist">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to image ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-[#B8860B]" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <Lightbox
        images={images}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={(next) => {
          setLightbox(next);
          setActive(next);
        }}
      />
    </div>
  );
}
