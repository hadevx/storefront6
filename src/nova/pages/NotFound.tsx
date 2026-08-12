import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { PRODUCTS } from "../data/products";
import { EASE } from "../lib/motion";
import { formatPrice } from "../lib/utils";
import { SmartImage } from "../components/ui/SmartImage";
import { LinkButton } from "../components/ui/Button";
import { SectionLabel } from "../components/ui/Bits";
import { TextReveal } from "../components/ui/Reveal";

export function NotFound() {
  const { pathname } = useLocation();
  const suggestions = PRODUCTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="edge mx-auto max-w-edge pb-24 pt-32 sm:pt-40">
      <SectionLabel index="404">Not found</SectionLabel>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        aria-hidden="true"
        className="display mt-6 text-[clamp(6rem,26vw,20rem)] leading-[0.78] text-paper/[0.07]">
        404
      </motion.p>

      <h1 className="display display-md -mt-[6vw] max-w-[15ch]">
        <TextReveal immediate lines={["This page isn't", "in the index."]} />
      </h1>

      <p className="mt-6 max-w-[48ch] text-[color:var(--nova-muted)] text-pretty">
        Nothing exists at <span className="meta text-paper">{pathname}</span>. It may have been
        retired, or the link may have been typed from memory.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton to="/" size="lg" magnetic arrow>
          Back to the index
        </LinkButton>
        <LinkButton to="/shop" size="lg" variant="outline" magnetic>
          Browse everything
        </LinkButton>
      </div>

      <div className="mt-24 border-t border-[color:var(--nova-line)] pt-10">
        <span className="label text-[color:var(--nova-muted)]">While you're here</span>
        <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-3">
          {suggestions.map((product, i) => (
            <motion.li
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE.out, delay: 0.3 + i * 0.08 }}>
              <Link to={`/product/${product.slug}`} data-cursor="view" className="group block">
                <SmartImage
                  src={product.images[0]}
                  alt={product.name}
                  sizes="(min-width: 640px) 30vw, 88vw"
                  wrapperClassName="aspect-[4/5] w-full bg-ink-soft"
                  className="transition-transform duration-700 ease-nova group-hover:scale-105"
                />
                <p className="label mt-4 text-[color:var(--nova-muted)]">{product.brand}</p>
                <p className="mt-2 font-display text-lg tracking-tighter2">{product.name}</p>
                <p className="meta mt-1 text-[color:var(--nova-muted)]">
                  {formatPrice(product.price)}
                </p>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
