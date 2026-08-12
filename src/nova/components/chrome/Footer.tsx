import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUp, Check } from "lucide-react";
import { CATEGORIES } from "../../data/categories";
import { scrollToTop } from "../../hooks/useSmoothScroll";
import { EASE, VIEWPORT_EARLY } from "../../lib/motion";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/Bits";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All products", to: "/shop" },
      { label: "New arrivals", to: "/new" },
      { label: "Collections", to: "/collections" },
      { label: "On sale", to: "/shop?sale=1" },
      { label: "Wishlist", to: "/wishlist" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "About NOVA", to: "/collections" },
      { label: "Curation policy", to: "/collections" },
      { label: "Stores", to: "/collections" },
      { label: "Careers", to: "/collections" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", to: "/checkout" },
      { label: "Returns", to: "/checkout" },
      { label: "Warranty", to: "/checkout" },
      { label: "Contact", to: "/account" },
    ],
  },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
      setState("error");
      return;
    }
    setState("done");
  };

  return (
    <form onSubmit={submit} noValidate className="max-w-md">
      <SectionLabel index="Dispatch">Twice a month, nothing else</SectionLabel>
      <p className="mt-5 text-[color:var(--nova-muted)] text-pretty">
        New arrivals, restocks and the occasional teardown. No countdown timers.
      </p>

      <div className="relative mt-7">
        <label htmlFor="nova-newsletter" className="sr-only">
          Email address
        </label>
        <input
          id="nova-newsletter"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="your@email.com"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? "nova-newsletter-error" : undefined}
          disabled={state === "done"}
          className="h-14 w-full border-b border-[color:var(--nova-line-strong)] bg-transparent pr-28 font-display text-lg tracking-tighter2 placeholder:text-smoke-600 focus-visible:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={state === "done"}
          className="label absolute bottom-4 right-0 flex items-center gap-2 transition-colors hover:text-volt disabled:text-volt">
          {state === "done" ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> Subscribed
            </>
          ) : (
            "Subscribe"
          )}
        </button>
      </div>

      {state === "error" && (
        <p id="nova-newsletter-error" role="alert" className="meta mt-3 text-volt">
          That address doesn't look right — check it and try again.
        </p>
      )}
    </form>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[color:var(--nova-line)] bg-ink text-paper">
      <div className="edge mx-auto max-w-edge pb-10 pt-20 sm:pt-28">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr]">
          <Newsletter />

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((column, ci) => (
              <Reveal key={column.title} delay={ci * 0.06} early>
                <h3 className="label text-[color:var(--nova-muted)]">{column.title}</h3>
                <ul className="mt-6 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="group relative inline-block text-sm text-paper/80 transition-colors hover:text-paper">
                        {link.label}
                        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-volt transition-transform duration-500 ease-nova group-hover:origin-left group-hover:scale-x-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* category strip */}
        <div className="mt-20 flex flex-wrap gap-x-6 gap-y-3 border-t border-[color:var(--nova-line)] pt-8">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/shop/${category.id}`}
              className="label text-[color:var(--nova-muted)] transition-colors hover:text-volt">
              {category.name}
            </Link>
          ))}
        </div>

        {/* meta */}
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="meta flex flex-wrap gap-x-6 gap-y-2 text-[color:var(--nova-muted)]">
            <span>© {new Date().getFullYear()} NOVA</span>
            <span>Curated electronics</span>
            <span className="hidden sm:inline">Lat 25.276 / Lon 55.296</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTop()}
            className="group label flex items-center gap-2 text-[color:var(--nova-muted)] transition-colors hover:text-volt">
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-500 ease-nova group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>

      {/* the wordmark runs off the bottom edge on purpose */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={VIEWPORT_EARLY}
        transition={{ duration: 1.2, ease: EASE.out }}
        aria-hidden="true"
        className="pointer-events-none select-none px-[var(--nova-edge)]">
        <span className="display block translate-y-[18%] text-[26vw] leading-[0.7] text-paper/[0.045]">
          NOVA
        </span>
      </motion.div>
    </footer>
  );
}
