import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useGetHomeCategorySectionsQuery } from "../redux/queries/productApi";
import ProductCard from "./ProductCard";

/**
 * HomeCategorySections — styled to MATCH your BrandsLogoMarquee / Hero vibe
 * - dark/burgundy background + cinematic overlays + grain
 * - tabs inside a glass panel (like marquee container)
 * - header typography + spacing consistent
 * - keeps your mobile overflow fixes
 */

export default function HomeCategorySections() {
  const { data, isLoading, isError, error, refetch } = useGetHomeCategorySectionsQuery();

  const sections = useMemo(() => data?.sections || [], [data]);

  const tabs = useMemo(() => {
    return sections
      .map((s, idx) => ({
        key: s?.category?._id || `idx-${idx}`,
        id: s?.category?._id || null,
        name: s?.category?.name || "Collection",
        products: s?.products || [],
      }))
      .filter((t) => t.name);
  }, [sections]);

  const [activeKey, setActiveKey] = useState(tabs[0]?.key);

  useEffect(() => {
    if (!tabs.length) return;
    const stillExists = tabs.some((t) => t.key === activeKey);
    if (!stillExists) setActiveKey(tabs[0].key);
  }, [tabs, activeKey]);

  const activeTab = tabs.find((t) => t.key === activeKey) || tabs[0];
  const activeCategoryId = activeTab?.id;
  const activeCategoryName = activeTab?.name;
  const products = activeTab?.products || [];

  const tabsWrapRef = useRef(null);

  const onSelectTab = (key) => {
    setActiveKey(key);
    tabsWrapRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  // ---------- Loading (match dark theme) ----------
  if (isLoading) {
    return (
      <section className="relative overflow-hidden bg-[#0c0607] py-16">
        {/* hero-like overlays */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06)_0%,transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(60,10,18,0.55)_0%,rgba(10,5,8,0.92)_70%,rgba(0,0,0,1)_100%)]" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_280px_rgba(0,0,0,0.85)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.35),transparent)]" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          {/* Panel */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.65)]">
            {/* Tabs skeleton */}
            <div className="flex flex-wrap gap-3 pb-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-10 w-28 rounded-full bg-white/10 animate-pulse" />
              ))}
            </div>

            {/* Header skeleton */}
            <div className="mt-10 flex items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="h-3 w-40 bg-white/10 rounded animate-pulse" />
                <div className="h-10 w-64 bg-white/10 rounded animate-pulse" />
              </div>
              <div className="h-3 w-24 bg-white/10 rounded animate-pulse" />
            </div>

            {/* Products skeleton */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
              {[...Array(8)].map((__, j) => (
                <div
                  key={j}
                  className="rounded-3xl border border-white/10 overflow-hidden bg-white/[0.02]">
                  <div className="aspect-[3/4] bg-white/10 animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 w-3/4 bg-white/10 rounded animate-pulse" />
                    <div className="h-4 w-1/2 bg-white/10 rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ---------- Error (match dark theme) ----------
  if (isError) {
    const msg =
      error?.data?.message || error?.error || "Failed to load home sections. Please try again.";

    return (
      <section className="relative overflow-hidden bg-[#0c0607] py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06)_0%,transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(60,10,18,0.55)_0%,rgba(10,5,8,0.92)_70%,rgba(0,0,0,1)_100%)]" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_280px_rgba(0,0,0,0.85)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.35),transparent)]" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.65)]">
            <p className="text-sm text-white/70">{msg}</p>
            <button
              type="button"
              onClick={refetch}
              className="mt-4 inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs tracking-[0.25em] uppercase text-[#f7f2ea] hover:bg-white/[0.10]">
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!tabs.length) return null;

  // ---------- Main ----------
  return (
    <section className="relative overflow-hidden bg-[#0c0607] py-16">
      {/* hero-like overlays (same as BrandsLogoMarquee) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(60,10,18,0.55)_0%,rgba(10,5,8,0.92)_70%,rgba(0,0,0,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_280px_rgba(0,0,0,0.85)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.35),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section heading (like marquee) */}
        <div className="mb-10 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-white/60">Collections</p>
          <h2 className="mt-3 font-serif test text-3xl md:text-5xl tracking-wide text-[#f7f2ea]">
            تصنيفات مختارة
          </h2>
          <p className="mt-3 text-sm text-white/70">اختر القسم المناسب وشاهد أحدث القطع</p>
        </div>

        {/* Glass panel container (like marquee container) */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.65)]">
          {/* Tabs */}
          <div ref={tabsWrapRef} className="mb-10">
            <div className="flex flex-wrap gap-3">
              {tabs.map((t) => {
                const isActive = t.key === activeKey;

                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => onSelectTab(t.key)}
                    className={[
                      "rounded-full px-4 py-2.5 text-[11px] sm:text-xs",
                      "tracking-[0.30em] uppercase transition",
                      "border",
                      "max-w-full",
                      isActive
                        ? "bg-white/[0.10] text-[#f7f2ea] border-white/20 shadow-[0_18px_60px_rgba(0,0,0,0.45)]"
                        : "bg-white/[0.04] text-white/70 border-white/10 hover:bg-white/[0.08] hover:text-[#f7f2ea]",
                    ].join(" ")}>
                    <span className="block truncate">{t.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="min-w-0">
              <p className="text-[11px] tracking-[0.35em] uppercase text-white/55 mb-3">
                New Collection
              </p>
              <h3 className="font-serif text-3xl md:text-5xl tracking-wide text-[#f7f2ea] break-words">
                {activeCategoryName}
              </h3>
            </div>

            {activeCategoryId ? (
              <Link
                to={`/category/${activeCategoryId}`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[11px] tracking-[0.30em] uppercase text-[#f7f2ea] hover:bg-white/[0.10]">
                View All →
              </Link>
            ) : null}
          </div>

          {/* Products */}
          {products.length ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
              {products.map((p, i) => (
                <ProductCard key={p?._id || `${activeKey}-${i}`} product={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm text-white/70">No products found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
