import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PRODUCTS, getProduct } from "../data/products";
import { IMG } from "../data/images";
import { EASE, VIEWPORT } from "../lib/motion";
import { formatPrice } from "../lib/utils";
import { SmartImage } from "../components/ui/SmartImage";
import { SectionLabel } from "../components/ui/Bits";
import { Reveal, TextReveal } from "../components/ui/Reveal";
import { LinkButton } from "../components/ui/Button";

interface Collection {
  index: string;
  title: string;
  accent: string;
  body: string;
  image: string;
  slugs: string[];
}

const COLLECTIONS: Collection[] = [
  {
    index: "01",
    title: "The desk",
    accent: "assembled",
    body: "Eight hours a day happens here. Everything on this list was chosen for how it behaves in month six, not week one.",
    image: IMG.flatlayApple,
    slugs: ["apple-macbook-pro-16-m4-max", "logitech-mx-master-4", "apple-magic-keyboard"],
  },
  {
    index: "02",
    title: "The commute",
    accent: "sealed",
    body: "Noise removed, battery irrelevant, pockets respected. The set we hand to anyone who flies more than twice a month.",
    image: IMG.headphonesDesk,
    slugs: ["sony-wh-1000xm6", "apple-airpods-pro-3", "apple-ipad-air-11-m3"],
  },
  {
    index: "03",
    title: "The studio",
    accent: "calibrated",
    body: "Instruments rather than gadgets. Colour you can trust, files you can grade, glass worth keeping for a decade.",
    image: IMG.dslrLenses,
    slugs: ["canon-eos-r5-mark-ii", "apple-ipad-pro-13-m4", "dji-air-3s"],
  },
  {
    index: "04",
    title: "The long night",
    accent: "wired",
    body: "Frames, latency and thermals — plus the small things that decide whether hour four is still fun.",
    image: IMG.gamingDesk,
    slugs: ["playstation-ps5-pro", "asus-rog-azoth", "xbox-series-x"],
  },
];

function CollectionBlock({ collection, flip }: { collection: Collection; flip: boolean }) {
  const items = collection.slugs.map(getProduct).filter(Boolean);

  return (
    <section className="border-t border-[color:var(--nova-line)] py-20 sm:py-28">
      <div className="edge mx-auto max-w-edge">
        <div
          className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
            flip ? "lg:[&>*:first-child]:order-2" : ""
          }`}>
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.2, ease: EASE.out }}
            className="aspect-[5/4] w-full overflow-hidden bg-ink-soft">
            <SmartImage
              src={collection.image}
              alt={collection.title}
              sizes="(min-width: 1024px) 46vw, 92vw"
              wrapperClassName="h-full w-full"
            />
          </motion.div>

          <Reveal>
            <span className="label text-volt">Collection {collection.index}</span>
            <h2 className="display display-md mt-6">
              {collection.title}{" "}
              <span className="serif-accent text-[color:var(--nova-muted)]">
                {collection.accent}
              </span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-[color:var(--nova-muted)] text-pretty">
              {collection.body}
            </p>

            <ul className="mt-10">
              {items.map(
                (product) =>
                  product && (
                    <li key={product.id} className="border-t border-[color:var(--nova-line)]">
                      <Link
                        to={`/product/${product.slug}`}
                        data-cursor="view"
                        className="group flex items-center gap-4 py-4">
                        <SmartImage
                          src={product.images[0]}
                          alt=""
                          width={480}
                          sizes="64px"
                          wrapperClassName="h-16 w-16 shrink-0 bg-ink-soft"
                          className="transition-transform duration-700 ease-nova group-hover:scale-110"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="label block text-[color:var(--nova-muted)]">
                            {product.brand}
                          </span>
                          <span className="mt-1 block truncate font-display tracking-tighter2">
                            {product.name}
                          </span>
                        </span>
                        <span className="meta tabular-nums">{formatPrice(product.price)}</span>
                      </Link>
                    </li>
                  ),
              )}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Collections() {
  return (
    <>
      <header className="edge mx-auto max-w-edge pb-12 pt-32 sm:pt-40">
        <SectionLabel index="Sets">Collections</SectionLabel>
        <h1 className="display display-lg mt-8 max-w-[13ch]">
          <TextReveal immediate lines={["Four sets,", "fully resolved."]} />
        </h1>
        <p className="mt-6 max-w-[54ch] text-[color:var(--nova-muted)] text-pretty">
          Rather than list {PRODUCTS.length} products and wish you luck, we build them into sets
          that actually work together — tested as a group, not as parts.
        </p>
      </header>

      {COLLECTIONS.map((collection, i) => (
        <CollectionBlock key={collection.index} collection={collection} flip={i % 2 === 1} />
      ))}

      <section className="edge mx-auto max-w-edge border-t border-[color:var(--nova-line)] py-20 text-center sm:py-28">
        <h2 className="display display-md mx-auto max-w-[16ch]">
          Want one built around you?
        </h2>
        <p className="mx-auto mt-6 max-w-[46ch] text-[color:var(--nova-muted)] text-pretty">
          Tell us what the day looks like and we'll assemble a set, with reasons attached.
        </p>
        <div className="mt-10 flex justify-center">
          <LinkButton to="/account" size="lg" magnetic arrow>
            Talk to the house
          </LinkButton>
        </div>
      </section>
    </>
  );
}
