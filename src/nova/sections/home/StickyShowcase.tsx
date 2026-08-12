import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { getProduct } from "../../data/products";
import { EASE, VIEWPORT } from "../../lib/motion";
import { formatPrice } from "../../lib/utils";
import { SmartImage } from "../../components/ui/SmartImage";
import { LinkButton } from "../../components/ui/Button";
import { SectionLabel } from "../../components/ui/Bits";

const SLUG = "apple-macbook-pro-16-m4-max";

/**
 * The product holds still while the argument for it scrolls past. One image,
 * three beats, no carousel.
 */
export function StickyShowcase() {
  const product = getProduct(SLUG);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.7, 0.25]);

  if (!product) return null;

  return (
    <section
      aria-labelledby="showcase-heading"
      className="relative border-y border-[color:var(--nova-line)] bg-ink-deep">
      <div ref={ref} className="edge mx-auto grid max-w-edge lg:grid-cols-2 lg:gap-16">
        {/* sticky visual */}
        <div className="relative lg:h-full">
          <div className="sticky top-[5.5rem] flex h-[62vh] items-center justify-center lg:h-[100svh] lg:top-0">
            <motion.div
              style={{ opacity: glow }}
              className="product-pool absolute h-[min(34rem,80vw)] w-[min(34rem,80vw)] blur-3xl"
              aria-hidden="true"
            />
            <motion.div style={{ y: imageY }} className="relative w-full">
              <SmartImage
                src={product.images[0]}
                alt={`${product.brand} ${product.name}`}
                sizes="(min-width: 1024px) 46vw, 92vw"
                wrapperClassName="mask-vignette aspect-[5/4] w-full bg-transparent"
                className="object-contain"
              />
            </motion.div>
          </div>
        </div>

        {/* scrolling argument */}
        <div className="flex flex-col justify-center py-16 lg:py-[16vh]">
          <SectionLabel index="03">Designed for everything</SectionLabel>
          <h2 id="showcase-heading" className="display display-md mt-8 max-w-[14ch]">
            {product.brand} {product.name}
          </h2>
          <p className="mt-6 max-w-[46ch] text-[color:var(--nova-muted)] text-pretty">
            {product.description}
          </p>

          <ol className="mt-16 space-y-16 lg:space-y-[22vh]">
            {product.story.map((block) => (
              <motion.li
                key={block.index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 1, ease: EASE.out }}
                className="border-t border-[color:var(--nova-line)] pt-6">
                <div className="flex items-baseline gap-4">
                  <span className="label text-volt">{block.index}</span>
                  <span className="label text-[color:var(--nova-muted)]">{block.eyebrow}</span>
                </div>
                <h3 className="display display-sm mt-5 max-w-[16ch]">{block.title}</h3>
                <p className="mt-4 max-w-[44ch] text-[color:var(--nova-muted)] text-pretty">
                  {block.body}
                </p>
              </motion.li>
            ))}
          </ol>

          <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-[color:var(--nova-line)] pt-8">
            <span className="display text-3xl tabular-nums">{formatPrice(product.price)}</span>
            <LinkButton to={`/product/${product.slug}`} size="lg" magnetic arrow>
              Discover
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
