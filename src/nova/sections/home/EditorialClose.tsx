import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { IMG } from "../../data/images";
import { SmartImage } from "../../components/ui/SmartImage";
import { LinkButton } from "../../components/ui/Button";
import { TextReveal } from "../../components/ui/Reveal";
import { Marquee } from "../../components/ui/Bits";

/** Full-bleed closer. One image, one sentence, one way forward. */
export function EditorialClose() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="close-heading"
      className="relative isolate flex min-h-[85svh] items-end overflow-hidden border-t border-[color:var(--nova-line)]">
      <motion.div style={{ y }} className="absolute inset-0 -z-10 h-[124%]">
        <SmartImage
          src={IMG.gamingRoom}
          alt=""
          sizes="100vw"
          wrapperClassName="h-full w-full"
          className="object-cover opacity-60"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />

      <div className="edge mx-auto w-full max-w-edge pb-14 pt-32">
        <h2 id="close-heading" className="display display-lg max-w-[13ch]">
          <TextReveal
            lines={[
              "Built for the",
              <span key="b">
                ones who <span className="serif-accent text-volt">notice</span>.
              </span>,
            ]}
          />
        </h2>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-8 border-t border-[color:var(--nova-line)] pt-8">
          <p className="max-w-[42ch] text-[color:var(--nova-muted)] text-pretty">
            Thirty-eight products, nineteen brands, one standard. Start anywhere — the index is
            small enough to read in an evening.
          </p>
          <LinkButton to="/shop" size="lg" magnetic arrow>
            Enter the index
          </LinkButton>
        </div>
      </div>

      <div className="absolute inset-x-0 top-0 border-b border-[color:var(--nova-line)] bg-ink/40 py-3 backdrop-blur-sm">
        <Marquee
          items={["Curated electronics", "Est. 2019", "Ships worldwide", "NOVA®"]}
          speed="fast"
          className="fade-edges-x text-paper/70"
        />
      </div>
    </section>
  );
}
