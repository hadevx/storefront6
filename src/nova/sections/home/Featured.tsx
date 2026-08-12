import { Link } from "react-router-dom";
import { FEATURED, PRODUCTS } from "../../data/products";
import { SectionLabel } from "../../components/ui/Bits";
import { Reveal, TextReveal } from "../../components/ui/Reveal";
import { ProductCard } from "../../components/product/ProductCard";

/**
 * Deliberately not a grid: four products at three different scales, offset
 * against each other, with an editorial note living in the negative space.
 */
export function Featured() {
  const picks = [...FEATURED, ...PRODUCTS.filter((p) => !p.featured)].slice(0, 4);

  return (
    <section aria-labelledby="featured-heading" className="edge mx-auto max-w-edge py-24 sm:py-36">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel index="02">Featured collection</SectionLabel>
          <h2 id="featured-heading" className="display display-lg mt-8 max-w-[12ch]">
            <TextReveal lines={["Fewer things.", "Chosen properly."]} />
          </h2>
        </div>

        <Reveal delay={0.15}>
          <Link
            to="/shop"
            className="group label flex items-center gap-3 pb-3 text-[color:var(--nova-muted)] transition-colors hover:text-volt">
            All products
            <span className="h-px w-10 bg-current transition-all duration-500 ease-nova group-hover:w-16" />
          </Link>
        </Reveal>
      </div>

      {/* Two independent columns rather than one grid: the right column is
          offset downward, which reads as editorial instead of leaving the
          holes a shared row grid produces. */}
      <div className="mt-20 grid gap-x-16 gap-y-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-16 sm:gap-24">
          {picks[0] && (
            <ProductCard
              product={picks[0]}
              index={0}
              ratio="tall"
              priority
              sizes="(min-width: 1024px) 46vw, 88vw"
            />
          )}

          <Reveal delay={0.1} className="max-w-[34ch] lg:pl-[10%]">
            <span className="label text-volt">House note</span>
            <p className="mt-6 font-editorial text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.35] text-paper text-pretty">
              “We buy every product before we sell it. If it doesn't survive a month on our own
              desks, it never reaches the index.”
            </p>
            <p className="meta mt-6 text-[color:var(--nova-muted)]">
              NOVA curation — established 2019
            </p>
          </Reveal>

          {picks[3] && (
            <ProductCard
              product={picks[3]}
              index={3}
              ratio="square"
              sizes="(min-width: 1024px) 46vw, 88vw"
            />
          )}
        </div>

        <div className="flex flex-col gap-16 sm:gap-24 lg:mt-40">
          {picks[1] && (
            <ProductCard
              product={picks[1]}
              index={1}
              ratio="portrait"
              sizes="(min-width: 1024px) 40vw, 88vw"
            />
          )}

          {picks[2] && (
            <ProductCard
              product={picks[2]}
              index={2}
              ratio="tall"
              sizes="(min-width: 1024px) 40vw, 88vw"
              className="lg:pr-[8%]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
