import { BRANDS, PRODUCTS } from "../../data/products";
import { Counter, SectionLabel } from "../../components/ui/Bits";
import { Reveal, TextReveal } from "../../components/ui/Reveal";

const PRINCIPLES = [
  {
    index: "01",
    title: "Bought before sold",
    body: "Every product is purchased at full price and used by the team before it can be listed.",
  },
  {
    index: "02",
    title: "No paid placement",
    body: "Position in the index is earned. Brands cannot buy a spot, a badge or a headline.",
  },
  {
    index: "03",
    title: "Kept honest",
    body: "When something is superseded, we say so on the page rather than quietly discounting it.",
  },
  {
    index: "04",
    title: "Serviced, not shipped",
    body: "Two-year house warranty on everything, handled by us rather than handed to the brand.",
  },
];

/**
 * The light beat. After three dark sections the page flips to paper — the
 * single biggest contrast moment in the scroll.
 */
export function Manifesto() {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className="on-paper relative bg-paper text-ink">
      <div className="edge mx-auto max-w-edge py-24 sm:py-36">
        <SectionLabel index="05">The house</SectionLabel>

        <h2
          id="manifesto-heading"
          className="display mt-10 max-w-[15ch] text-[clamp(2.4rem,7.5vw,7rem)]">
          <TextReveal
            lines={[
              "The future of",
              "technology,",
              <span key="c">
                <span className="serif-accent">curated</span>.
              </span>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="max-w-[44ch] text-lg leading-relaxed text-ink/70 text-pretty">
              NOVA is not a marketplace. It is a small, opinionated index of the electronics we
              believe are worth owning — assembled by people who care more about how a product
              behaves in month six than how it demos in week one.
            </p>
          </Reveal>

          {/* counters */}
          <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-4">
            {[
              { value: PRODUCTS.length, suffix: "", label: "Products in rotation" },
              { value: BRANDS.length, suffix: "", label: "Brands accepted" },
              { value: 24, suffix: "h", label: "Dispatch window" },
              { value: 2, suffix: "yr", label: "House warranty" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <p className="display text-[clamp(2.4rem,5vw,3.6rem)] leading-none">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="label mt-4 max-w-[12ch] text-ink/50">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* principles */}
        <ul className="mt-24 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.index} delay={i * 0.07}>
              <li className="border-t border-ink/15 pt-6">
                <span className="label text-ink/40">{principle.index}</span>
                <h3 className="mt-5 font-display text-xl tracking-tighter2">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60 text-pretty">
                  {principle.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
