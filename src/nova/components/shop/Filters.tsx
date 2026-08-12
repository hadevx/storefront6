import { useId } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { CategoryId, Filters } from "../../types";
import { CATEGORIES } from "../../data/categories";
import { BRANDS, FEATURES, PRICE_CEILING } from "../../data/products";
import { cn, formatPrice } from "../../lib/utils";

export const EMPTY_FILTERS: Filters = {
  categories: [],
  brands: [],
  features: [],
  maxPrice: PRICE_CEILING,
  minRating: 0,
  inStockOnly: false,
};

export function countActive(filters: Filters) {
  return (
    filters.categories.length +
    filters.brands.length +
    filters.features.length +
    (filters.maxPrice < PRICE_CEILING ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0)
  );
}

/* ------------------------------- primitives ------------------------------- */

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-[color:var(--nova-line)] py-7">
      <legend className="label sr-only">{title}</legend>
      <p className="label text-[color:var(--nova-muted)]" aria-hidden="true">
        {title}
      </p>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

/** A square marker rather than a stock checkbox — still a real input. */
function Toggle({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="group flex cursor-pointer items-center justify-between py-1.5 text-sm">
      <span className="flex items-center gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span
          className={cn(
            "grid h-4 w-4 shrink-0 place-items-center border transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-volt",
            checked
              ? "border-volt bg-volt text-ink"
              : "border-[color:var(--nova-line-strong)] group-hover:border-current",
          )}>
          {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
        </span>
        <span
          className={cn(
            "transition-colors",
            checked ? "text-current" : "text-[color:var(--nova-muted)] group-hover:text-current",
          )}>
          {label}
        </span>
      </span>
      {count !== undefined && (
        <span className="meta text-[color:var(--nova-muted)]">
          {String(count).padStart(2, "0")}
        </span>
      )}
    </label>
  );
}

/* --------------------------------- panel ---------------------------------- */

interface FilterPanelProps {
  filters: Filters;
  onChange: (next: Filters) => void;
  counts: Record<string, number>;
}

export function FilterPanel({ filters, onChange, counts }: FilterPanelProps) {
  const toggle = <K extends "categories" | "brands" | "features">(key: K, value: string) => {
    const list = filters[key] as string[];
    onChange({
      ...filters,
      [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    } as Filters);
  };

  return (
    <div>
      <Group title="Category">
        <div className="space-y-0.5">
          {CATEGORIES.map((category) => (
            <Toggle
              key={category.id}
              label={category.name}
              count={counts[category.id]}
              checked={filters.categories.includes(category.id)}
              onChange={() => toggle("categories", category.id as CategoryId)}
            />
          ))}
        </div>
      </Group>

      <Group title="Brand">
        <div className="max-h-56 space-y-0.5 overflow-y-auto pr-2" data-lenis-prevent>
          {BRANDS.map((brand) => (
            <Toggle
              key={brand}
              label={brand}
              checked={filters.brands.includes(brand)}
              onChange={() => toggle("brands", brand)}
            />
          ))}
        </div>
      </Group>

      <Group title="Price">
        <div className="flex items-baseline justify-between">
          <span className="meta text-[color:var(--nova-muted)]">Up to</span>
          <motion.span
            key={filters.maxPrice}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            className="font-display text-xl tabular-nums tracking-tighter2">
            {formatPrice(filters.maxPrice)}
          </motion.span>
        </div>
        <input
          type="range"
          min={100}
          max={PRICE_CEILING}
          step={50}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          aria-label="Maximum price"
          className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-none bg-[color:var(--nova-line-strong)] accent-volt"
        />
        <div className="meta mt-2 flex justify-between text-[color:var(--nova-muted)]">
          <span>$100</span>
          <span>{formatPrice(PRICE_CEILING)}</span>
        </div>
      </Group>

      <Group title="Rating">
        <div className="flex flex-wrap gap-2">
          {[0, 4.5, 4.7, 4.8].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => onChange({ ...filters, minRating: value })}
              aria-pressed={filters.minRating === value}
              className={cn(
                "label border px-3 py-2 transition-colors",
                filters.minRating === value
                  ? "border-volt bg-volt text-ink"
                  : "border-[color:var(--nova-line-strong)] text-[color:var(--nova-muted)] hover:text-current",
              )}>
              {value === 0 ? "Any" : `${value}+`}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Availability">
        <Toggle
          label="In stock only"
          checked={filters.inStockOnly}
          onChange={() => onChange({ ...filters, inStockOnly: !filters.inStockOnly })}
        />
      </Group>

      <Group title="Features">
        <div className="flex flex-wrap gap-2">
          {FEATURES.map((feature) => (
            <button
              key={feature}
              type="button"
              onClick={() => toggle("features", feature)}
              aria-pressed={filters.features.includes(feature)}
              className={cn(
                "label border px-3 py-2 transition-colors",
                filters.features.includes(feature)
                  ? "border-volt bg-volt text-ink"
                  : "border-[color:var(--nova-line-strong)] text-[color:var(--nova-muted)] hover:text-current",
              )}>
              {feature}
            </button>
          ))}
        </div>
      </Group>
    </div>
  );
}
