import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * CaaSCafePoster
 * ✅ Same style of animation:
 * - starts ONCE when component is in view (not tied to scroll)
 * - NO opacity fades
 * - Image does NOT move
 * - Image starts blurry -> becomes clear
 * - Text reveals by words (y/skew), then settles
 */

export default function CaaSCafePoster({ bgSrc = "/r.jpg" }) {
  const rootRef = useRef(null);

  const imgRef = useRef(null);
  const grainRef = useRef(null);

  const leftMiniRef = useRef(null);
  const rightMiniRef = useRef(null);
  const mobileMinisRef = useRef(null);

  const arabicRef = useRef(null);
  const englishRef = useRef(null);
  const lineRef = useRef(null);
  const creditsRef = useRef(null);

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
      // Split English words (Arabic is a single word here, animate as a whole)
      const englishSplit = splitWords(englishRef.current);

      // ---- initial states (no opacity) ----
      gsap.set(imgRef.current, {
        filter: "blur(10px) saturate(0.9)",
        willChange: "filter",
      });

      gsap.set(arabicRef.current, { y: 28, skewY: 2.5 });
      gsap.set(englishSplit.words, { yPercent: 140, skewY: 6 });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "50% 50%" });

      gsap.set([leftMiniRef.current, rightMiniRef.current], { y: 16, rotate: -1 });
      gsap.set(mobileMinisRef.current, { y: 14 });
      gsap.set(creditsRef.current, { y: 18 });

      // optional: tiny grain drift (no opacity change)
      gsap.set(grainRef.current, { y: 0 });

      // ---- timeline (plays once on enter) ----
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      // BG blur -> clear
      tl.to(imgRef.current, { duration: 1.15, filter: "blur(0px) saturate(1)" }, 0);

      // subtle grain drift
      tl.to(grainRef.current, { duration: 1.4, y: -8, ease: "power2.out" }, 0);

      // minis
      tl.to([leftMiniRef.current, rightMiniRef.current], { duration: 0.75, y: 0, rotate: 0 }, 0.1);
      tl.to(mobileMinisRef.current, { duration: 0.7, y: 0 }, 0.12);

      // Arabic title (single hero push)
      tl.to(arabicRef.current, { duration: 0.95, y: 0, skewY: 0 }, 0.12);

      // English words reveal
      tl.to(englishSplit.words, { duration: 0.9, yPercent: 0, skewY: 0, stagger: 0.05 }, 0.28);

      // line draw
      tl.to(lineRef.current, { duration: 0.7, scaleX: 1 }, 0.52);

      // credits
      tl.to(creditsRef.current, { duration: 0.8, y: 0 }, 0.55);

      // Trigger once when poster is in view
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
        englishSplit.revert();
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative h-screen w-full overflow-hidden overflow-x-hidden bg-black">
      {/* Background Image FULLSCREEN */}
      <img
        ref={imgRef}
        src={bgSrc}
        alt="CAAS cafe background"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Cinematic Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Warm color grade */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,18,12,0.35)_0%,rgba(20,10,8,0.55)_100%)]" />

      {/* Strong Vignette Shadow */}
      <div className="absolute inset-0 shadow-[inset_0_0_300px_rgba(0,0,0,0.9)]" />

      {/* Diagonal soft shadow */}
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,0,0,0.55)_0%,transparent_45%)]" />

      {/* Subtle Grain Texture */}
      <div
        ref={grainRef}
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.4),transparent)]"
      />

      {/* Content */}
      <div className="relative h-full w-full text-[#f7f2ea] flex items-center justify-center px-6">
        {/* Center Lockup */}
        <div className="relative text-center max-w-[92vw]">
          {/* Side Mini Labels */}
          <div
            ref={leftMiniRef}
            className="absolute left-0 top-[40px] -translate-x-[120%] text-[11px] tracking-[0.35em] opacity-80 hidden sm:block">
            ES <br /> TD
          </div>

          <div
            ref={rightMiniRef}
            className="absolute right-0 top-[40px] translate-x-[120%] text-[11px] tracking-[0.35em] opacity-80 hidden sm:block">
            20 <br /> 25
          </div>

          {/* On mobile: mini labels above */}
          <div
            ref={mobileMinisRef}
            className="sm:hidden flex justify-between text-[11px] tracking-[0.35em] opacity-80 mb-6 px-2">
            <div>
              ES <br /> TD
            </div>
            <div>
              20 <br /> 25
            </div>
          </div>

          {/* Arabic Title */}
          <div
            ref={arabicRef}
            dir="rtl"
            className="text-[84px] test sm:text-[110px] leading-[1.5] font-semibold tracking-wide"
            style={{ textShadow: "0 20px 60px rgba(0,0,0,0.7)" }}>
            هــيّام
          </div>

          {/* English Title */}
          <div
            ref={englishRef}
            className="mt-10 text-[44px] sm:text-[60px] font-serif tracking-[0.25em]"
            style={{ textShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
            HAYAM
          </div>

          {/* Decorative Line */}
          <div ref={lineRef} className="mt-6 flex items-center justify-center max-w-[92vw]">
            <div className="h-px w-36 sm:w-48 bg-[#f7f2ea]/60" />
            <div className="mx-4 text-[12px] opacity-70" dir="rtl">
              ــ
            </div>
            <div className="h-px w-36 sm:w-48 bg-[#f7f2ea]/60" />
          </div>
        </div>

        {/* Bottom Credits */}
        <div
          ref={creditsRef}
          className="absolute bottom-6 left-0 right-0 px-6 sm:px-10 flex justify-between text-[12px] opacity-80">
          <div>© WebSchema</div>
          <div>©2025</div>
        </div>
      </div>
    </div>
  );
}
