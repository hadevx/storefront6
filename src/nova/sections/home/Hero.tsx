import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { getProduct } from "../../data/products";
import { usePointerFine, usePrefersReducedMotion } from "../../hooks";
import { EASE } from "../../lib/motion";
import { formatPrice } from "../../lib/utils";
import { SmartImage } from "../../components/ui/SmartImage";
import { LinkButton } from "../../components/ui/Button";
import { TextReveal } from "../../components/ui/Reveal";

const HERO_SLUG = "sony-wh-1000xm6";

/**
 * Asymmetric by design: the headline owns the left, the product owns the right,
 * and they overlap in the middle so the type reads as one plane in front of
 * another rather than as a caption for a picture.
 */
export function Hero() {
  const product = getProduct(HERO_SLUG);
  const sectionRef = useRef<HTMLElement>(null);
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const productY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const productScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const typeY = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Shallow pointer parallax between the two planes.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(px, { stiffness: 90, damping: 20 });
  const tiltY = useSpring(py, { stiffness: 90, damping: 20 });
  const productX = useTransform(tiltX, (v) => v * 22);
  const productPY = useTransform(tiltY, (v) => v * 16);
  const typeX = useTransform(tiltX, (v) => v * -8);

  const onPointerMove = (event: React.PointerEvent) => {
    if (!fine || reduced) return;
    px.set((event.clientX / window.innerWidth - 0.5) * 2);
    py.set((event.clientY / window.innerHeight - 0.5) * 2);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      aria-label="NOVA — technology, refined"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28">
      {/* ground */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hairline-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* top meta */}
      <motion.div
        style={{ opacity: fade }}
        className="edge relative z-30 mx-auto flex w-full max-w-edge items-start justify-between">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE.out, delay: 0.15 }}
          className="label max-w-[18ch] leading-[1.8] text-[color:var(--nova-muted)]">
          The next generation
          <br />
          of technology
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE.out, delay: 0.25 }}
          className="meta hidden text-right leading-[1.9] text-[color:var(--nova-muted)] sm:block">
          Index N° 001
          <br />
          <span className="text-volt">38 products in rotation</span>
        </motion.p>
      </motion.div>

      {/* stage */}
      <div className="relative flex flex-1 items-center">
        {/* product plane — sits behind the type, off to the right */}
        {product && (
          <motion.div
            style={{ y: productY, scale: productScale, x: productX }}
            className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-full items-center justify-center lg:w-[58%] lg:justify-end lg:pr-[2vw]">
            <motion.div
              style={{ y: productPY }}
              initial={{ opacity: 0, scale: 1.14 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease: EASE.out, delay: 0.2 }}
              className="pointer-events-auto relative w-[min(84vw,34rem)] lg:w-[min(46vw,40rem)]">
              <div
                className="product-pool absolute inset-[-18%] -z-10 opacity-70 blur-2xl"
                aria-hidden="true"
              />
              <Link
                to={`/product/${product.slug}`}
                data-cursor="view"
                aria-label={`View ${product.brand} ${product.name}`}
                className="group block">
                <div className={reduced ? "" : "animate-float"}>
                  <SmartImage
                    src={product.images[0]}
                    alt={`${product.brand} ${product.name}`}
                    priority
                    width={1440}
                    sizes="(min-width: 1024px) 46vw, 84vw"
                    wrapperClassName="mask-vignette aspect-square w-full bg-transparent opacity-70 lg:opacity-100"
                    className="object-contain saturate-[0.55] transition-transform duration-[1200ms] ease-nova group-hover:scale-[1.05]"
                  />
                </div>
              </Link>
            </motion.div>
          </motion.div>
        )}

        {/* type plane */}
        <motion.div
          style={{ y: typeY, x: typeX, opacity: fade }}
          className="edge relative z-20 mx-auto w-full max-w-edge">
          <h1 className="display display-xl pointer-events-none max-w-[9ch]">
            <TextReveal
              immediate
              delay={0.35}
              lines={[
                <span key="a" className="block">
                  Technology,
                </span>,
                <span key="b" className="block">
                  <span className="serif-accent pr-[0.06em] text-volt">refined</span>.
                </span>,
              ]}
            />
          </h1>

          {/* product tag */}
          {product && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE.out, delay: 1.1 }}
              className="mt-10 hidden lg:block">
              <span className="label text-volt">Flagship / 001</span>
              <p className="mt-3 font-display text-lg tracking-tighter2">
                {product.brand} {product.name}
              </p>
              <p className="meta mt-1.5 text-[color:var(--nova-muted)]">
                {formatPrice(product.price)} · {product.descriptor}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* base */}
      <motion.div
        style={{ opacity: fade }}
        className="edge relative z-30 mx-auto w-full max-w-edge pb-8 pt-6">
        <div className="flex flex-col gap-8 border-t border-[color:var(--nova-line)] pt-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE.out, delay: 0.9 }}
            className="max-w-[34ch] text-[0.95rem] leading-relaxed text-[color:var(--nova-muted)] text-pretty">
            Discover exceptional devices engineered for the way you live, work and create.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE.out, delay: 1 }}
            className="flex flex-wrap items-center gap-3">
            <LinkButton to="/shop" size="lg" magnetic arrow>
              Explore collection
            </LinkButton>
            <LinkButton to="/new" size="lg" variant="outline" magnetic>
              View new arrivals
            </LinkButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="hidden items-center gap-3 text-[color:var(--nova-muted)] lg:flex">
            <span className="label">Scroll</span>
            <motion.span
              animate={reduced ? {} : { y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
              <ArrowDown className="h-4 w-4" strokeWidth={1.25} />
            </motion.span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
