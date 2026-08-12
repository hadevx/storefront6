import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { StoryBlock } from "../../types";
import { cn } from "../../lib/utils";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SmartImage } from "../ui/SmartImage";
import { SectionLabel } from "../ui/Bits";
import { TextReveal } from "../ui/Reveal";

function Block({ block, flip }: { block: StoryBlock; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      ref={ref}
      className={cn(
        "grid items-center gap-10 lg:grid-cols-2 lg:gap-20",
        flip && "lg:[&>*:first-child]:order-2",
      )}>
      <div className="stage relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/4] lg:aspect-[5/4]">
        <motion.div style={{ y }} className="absolute inset-0 h-[118%]">
          <SmartImage
            src={block.image}
            alt={block.title}
            sizes="(min-width: 1024px) 46vw, 92vw"
            wrapperClassName="h-full w-full"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 1, ease: EASE.out }}>
        <div className="flex items-baseline gap-4">
          <span className="display text-[clamp(2.6rem,7vw,5.5rem)] leading-none text-volt">
            {block.index}
          </span>
          <span className="label text-[color:var(--nova-muted)]">— {block.eyebrow}</span>
        </div>
        <h3 className="display display-sm mt-8 max-w-[16ch] text-balance">{block.title}</h3>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[color:var(--nova-muted)] text-pretty">
          {block.body}
        </p>
      </motion.div>
    </div>
  );
}

export function Story({ blocks }: { blocks: StoryBlock[] }) {
  if (!blocks.length) return null;

  return (
    <section
      aria-labelledby="story-heading"
      className="border-t border-[color:var(--nova-line)] bg-ink-deep">
      <div className="edge mx-auto max-w-edge py-24 sm:py-32">
        <SectionLabel index="Story">In use</SectionLabel>
        <h2 id="story-heading" className="display display-md mt-8 max-w-[14ch]">
          <TextReveal lines={["Designed for", "everything."]} />
        </h2>

        <div className="mt-20 space-y-20 sm:space-y-28">
          {blocks.map((block, i) => (
            <Block key={block.index} block={block} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
