import { Marquee } from "../../components/ui/Bits";

const PHRASES = [
  "Curated, not catalogued",
  "Free shipping over $500",
  "Two-year house warranty",
  "38 products in rotation",
  "Ships within 24 hours",
  "Authorised stock only",
];

/** A deliberately small beat between two large sections. */
export function Ticker() {
  return (
    <div className="border-y border-[color:var(--nova-line)] bg-ink py-4">
      <Marquee items={PHRASES} className="fade-edges-x text-[color:var(--nova-muted)]" />
    </div>
  );
}
