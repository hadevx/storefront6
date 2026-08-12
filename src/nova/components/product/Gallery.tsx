import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { useKey, useLockScroll, usePointerFine } from "../../hooks";
import { imageUrl } from "../../data/images";
import { cn, pad } from "../../lib/utils";
import { EASE } from "../../lib/motion";
import { SmartImage } from "../ui/SmartImage";

interface GalleryProps {
  images: string[];
  alt: string;
}

/**
 * Gallery with three levels of looking: the frame, a pointer-tracked zoom on
 * hover, and a fullscreen view. Keyboard reaches all of them.
 */
export function Gallery({ images, alt }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightbox, setLightbox] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  useLockScroll(lightbox);
  useKey("Escape", () => setLightbox(false), lightbox);
  useKey("ArrowRight", () => setIndex((i) => (i + 1) % images.length), lightbox);
  useKey("ArrowLeft", () => setIndex((i) => (i - 1 + images.length) % images.length), lightbox);

  const onMove = (event: React.PointerEvent) => {
    if (!fine || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <>
      <div className="flex flex-col-reverse gap-4 lg:flex-row lg:gap-6">
        {/* thumbnails */}
        <div
          role="tablist"
          aria-label="Product images"
          className="no-scrollbar flex gap-3 overflow-x-auto lg:w-20 lg:shrink-0 lg:flex-col lg:overflow-visible">
          {images.map((image, i) => (
            <button
              key={image + i}
              role="tab"
              aria-selected={i === index}
              aria-label={`View image ${i + 1} of ${images.length}`}
              onClick={() => setIndex(i)}
              className={cn(
                "relative aspect-square w-16 shrink-0 overflow-hidden border transition-colors duration-300 lg:w-full",
                i === index
                  ? "border-volt"
                  : "border-[color:var(--nova-line)] opacity-55 hover:opacity-100",
              )}>
              <SmartImage
                src={image}
                alt=""
                width={480}
                sizes="80px"
                wrapperClassName="h-full w-full bg-ink-soft"
              />
            </button>
          ))}
        </div>

        {/* stage */}
        <div className="relative flex-1">
          <div
            ref={stageRef}
            data-cursor="zoom"
            onPointerEnter={() => setZooming(true)}
            onPointerLeave={() => setZooming(false)}
            onPointerMove={onMove}
            onClick={() => setLightbox(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightbox(true);
              }
            }}
            aria-label="Open fullscreen image"
            className="stage relative aspect-[4/5] w-full cursor-zoom-in overflow-hidden sm:aspect-square lg:aspect-[4/5]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={images[index]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE.out }}
                className="absolute inset-0">
                <motion.div
                  animate={{ scale: zooming && fine ? 1.7 : 1 }}
                  transition={{ duration: 0.7, ease: EASE.out }}
                  style={{ transformOrigin: origin }}
                  className="h-full w-full">
                  <SmartImage
                    src={images[index]}
                    alt={`${alt} — view ${index + 1}`}
                    priority={index === 0}
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    wrapperClassName="h-full w-full bg-transparent"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Chips, not bare text: the stage behind them can be any colour. */}
            <span className="meta pointer-events-none absolute bottom-4 left-4 bg-ink/65 px-2 py-1.5 text-paper backdrop-blur-sm">
              {pad(index + 1)} / {pad(images.length)}
            </span>

            <span className="label pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 bg-ink/65 px-2.5 py-2 text-paper backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" strokeWidth={1.25} />
              Fullscreen
            </span>
          </div>
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${alt} gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[92] flex flex-col bg-ink-deep/97 backdrop-blur-md">
            <div className="edge flex items-center justify-between py-5">
              <span className="meta text-[color:var(--nova-muted)]">
                {pad(index + 1)} / {pad(images.length)} — {alt}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(false)}
                aria-label="Close fullscreen"
                data-cursor="close"
                className="grid h-11 w-11 place-items-center border border-[color:var(--nova-line-strong)] transition-colors hover:border-volt hover:text-volt">
                <X className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center px-4 pb-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[index]}
                  src={imageUrl(images[index], 1920, 82)}
                  alt={`${alt} — view ${index + 1}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.45, ease: EASE.out }}
                  className="max-h-full max-w-full object-contain"
                />
              </AnimatePresence>
            </div>

            <div className="edge flex items-center justify-center gap-3 pb-8">
              {images.map((image, i) => (
                <button
                  key={image + i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={cn(
                    "h-px w-12 transition-colors duration-300",
                    i === index ? "bg-volt" : "bg-[color:var(--nova-line-strong)]",
                  )}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
