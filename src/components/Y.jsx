import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroCloneEcom — entrance animations ONCE when in view
 * ✅ Image does NOT move
 * ✅ Image starts BLURRY then becomes CLEAR when in view
 * ✅ Text/blocks use transforms only (no opacity fades)
 */

export default function HeroCloneEcom({ imgSrc = "/b.jpg" }) {
  const rootRef = useRef(null);

  const imgRef = useRef(null);
  const highlightRef = useRef(null);

  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const ctasRef = useRef(null);
  const trustRef = useRef(null);
  const promoRef = useRef(null);

  const splitWords = (el) => {
    if (!el) return { words: [], revert: () => {} };
    const original = el.textContent || "";
    const words = original.trim().split(/\s+/);

    el.setAttribute("data-original", original);
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="inline-block overflow-hidden align-baseline">
             <span class="inline-block will-change-transform">${w}&nbsp;</span>
           </span>`,
      )
      .join("");

    const inner = Array.from(el.querySelectorAll("span > span"));
    const revert = () => {
      el.innerHTML = "";
      el.textContent = original;
    };
    return { words: inner, revert };
  };

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const titleSplit = splitWords(titleRef.current);
      const descSplit = splitWords(descRef.current);

      // ---------- Initial states (NO opacity) ----------
      // Image: start blurry, no movement
      gsap.set(imgRef.current, {
        scale: 1, // keep fixed
        y: 0,
        x: 0,
        filter: "blur(10px) saturate(0.9)",
        willChange: "filter",
      });

      // subtle highlight drift (optional, no opacity changes)
      gsap.set(highlightRef.current, { x: 0, y: 0 });

      // word splits
      gsap.set(titleSplit.words, { yPercent: 120, skewY: 6 });
      gsap.set(descSplit.words, { yPercent: 130, skewY: 4 });

      // blocks
      gsap.set(badgeRef.current, { x: -10, y: 8, rotate: -1 });
      gsap.set(ctasRef.current, { y: 14, scale: 0.98 });
      gsap.set(promoRef.current, { y: 18, rotate: 0.5 });

      const trustPills = trustRef.current?.querySelectorAll?.("[data-pill]");
      if (trustPills?.length) gsap.set(trustPills, { y: 12 });

      // ---------- Timeline (plays when in view) ----------
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

      // Image blur -> clear (no move)
      tl.to(imgRef.current, { duration: 1.1, filter: "blur(0px) saturate(1)" }, 0);

      // highlight drift for life (optional)
      tl.to(highlightRef.current, { duration: 1.3, x: 50, y: -35, ease: "power2.out" }, 0);

      // Badge
      tl.to(badgeRef.current, { duration: 0.7, x: 0, y: 0, rotate: 0 }, 0.08);

      // Title words
      tl.to(titleSplit.words, { duration: 0.9, yPercent: 0, skewY: 0, stagger: 0.04 }, 0.16);

      // Desc words
      tl.to(descSplit.words, { duration: 0.8, yPercent: 0, skewY: 0, stagger: 0.02 }, 0.34);

      // CTAs
      tl.to(ctasRef.current, { duration: 0.7, y: 0, scale: 1 }, 0.5);

      // Trust pills
      if (trustPills?.length) {
        tl.to(trustPills, { duration: 0.6, y: 0, stagger: 0.08 }, 0.58);
      }

      // Promo card
      tl.to(promoRef.current, { duration: 0.85, y: 0, rotate: 0 }, 0.24);

      // Trigger once when in view
      const st = ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top 85%",
        once: true,
        onEnter: () => tl.play(0),
      });

      ScrollTrigger.refresh();

      return () => {
        st.kill();
        tl.kill();
        titleSplit.revert();
        descSplit.revert();
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-white">
      {/* Top media */}
      <div className="mt-6 px-3 sm:px-4 overflow-x-hidden">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 shadow-[0_30px_90px_rgba(0,0,0,0.10)]">
          <div className="relative">
            <img
              ref={imgRef}
              src={imgSrc}
              alt="New collection"
              className="w-full h-[260px] sm:h-[340px] md:h-[460px] object-cover"
              style={{ objectPosition: "50% 30%" }}
              loading="eager"
            />

            {/* cinematic overlays */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.45)_100%)]" />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_rgba(0,0,0,0.40)]" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.45),transparent)]" />

            {/* corner highlight */}
            <div
              ref={highlightRef}
              className="pointer-events-none absolute -inset-24 opacity-60 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22)_0%,transparent_55%)]"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-16 sm:pb-20 overflow-x-hidden">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          {/* Left */}
          <div className="min-w-0">
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              New drop • Limited stock
            </div>

            <h1
              ref={titleRef}
              className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-950 leading-[1.05]">
              Effortless fits for everyday confidence
            </h1>

            <p ref={descRef} className="mt-4 text-sm sm:text-base text-neutral-600 max-w-xl">
              Premium essentials, clean cuts, and comfortable fabrics. Shop the latest collection
              made for Kuwait delivery.
            </p>

            <div ref={ctasRef} className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center">
              <Link
                to="/all-products"
                className="group inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition">
                Shop new arrivals
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/category/best-sellers"
                className="inline-flex items-center justify-center rounded-full border border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition">
                Best sellers
              </Link>
            </div>

            <div ref={trustRef} className="mt-6 flex flex-wrap gap-2 text-xs text-neutral-600">
              <span data-pill className="rounded-full border border-neutral-200 bg-white px-3 py-1">
                Fast Kuwait delivery
              </span>
              <span data-pill className="rounded-full border border-neutral-200 bg-white px-3 py-1">
                Easy exchanges
              </span>
              <span data-pill className="rounded-full border border-neutral-200 bg-white px-3 py-1">
                Secure checkout
              </span>
            </div>
          </div>

          {/* Right */}
          <div ref={promoRef} className="md:justify-self-end w-full md:max-w-sm min-w-0">
            <div className="rounded-3xl border border-neutral-200 bg-white shadow-[0_18px_70px_rgba(0,0,0,0.10)] p-5 sm:p-6">
              <p className="text-xs font-semibold text-neutral-500">Today’s offer</p>
              <p className="mt-2 text-lg font-semibold text-neutral-900">
                Extra <span className="text-emerald-600">10% off</span> on selected items
              </p>
              <p className="mt-2 text-sm text-neutral-600">
                Limited time. Browse the sale section and grab your size before it’s gone.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3">
                  <p className="text-neutral-500 text-xs">Delivery</p>
                  <p className="font-semibold text-neutral-900 mt-1">24–48 hrs</p>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3">
                  <p className="text-neutral-500 text-xs">Exchange</p>
                  <p className="font-semibold text-neutral-900 mt-1">Easy</p>
                </div>
              </div>

              <Link
                to="/sale"
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition">
                Shop sale
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-yellow-100/70 via-pink-100/40 to-transparent" />
    </section>
  );
}
