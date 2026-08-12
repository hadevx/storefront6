import React from "react";

export default function HossamHouseGrid() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* ====== HERO GRID (AS-IS) ====== */}
      <div className="flex items-center justify-center p-2 sm:p-8">
        <div className="w-full max-w-[1000px] grid grid-cols-3 grid-rows-3 gap-2 sm:gap-6">
          {/* LEFT: MENU (tall) */}
          <div className="row-span-1 sm:row-span-3 bg-[#d7b37a] relative flex items-center justify-center p-8">
            <MenuPanel />
          </div>

          {/* RIGHT TOP: BRAND (beige) */}
          <div className="col-span-2 sm:col-span-2 row-span-1 bg-[#e3caa6] flex items-center justify-center p-10">
            <BrandText dark />
          </div>

          {/* MIDDLE: ABOUT */}
          <div className="col-span-3 sm:col-span-1 row-span-1 bg-[#b40d17] flex items-center justify-center p-8">
            <InfoCard title="About" subtitle="نبذة" />
          </div>

          {/* MIDDLE: CONTACT */}
          <div className=" col-span-2 sm:col-span-1 row-span-2 bg-[#e76f51] flex items-center justify-center p-8">
            <InfoCard title="Contact" subtitle="تواصل" />
          </div>

          {/* RIGHT: BIG HERO (charcoal) */}
          <div className="col-span-1 row-span-2 sm:row-span-1 bg-[#3e4346] flex items-center justify-center p-12">
            <BrandText light large />
          </div>
        </div>
      </div>

      {/* ====== CATEGORIES (NEW) ====== */}
      <CategorySection />

      {/* ====== MORE SECTIONS (ADDED BELOW CATEGORIES) ====== */}
      <ShowcaseSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </div>
  );
}

/* ==================== NEW: CATEGORY SECTION ==================== */

function CategorySection() {
  const categories = [
    {
      ar: "الهوية",
      en: "Branding",
      desc: "شعارات، ألوان، وأنظمة بصرية.",
      bg: "#3e4346",
      text: "light",
      span: "col-span-2",
    },
    {
      ar: "واجهات",
      en: "UI/UX",
      desc: "تصميم مواقع وتطبيقات.",
      bg: "#e3caa6",
      text: "dark",
      span: "col-span-1",
    },
    {
      ar: "محتوى",
      en: "Content",
      desc: "قوالب، منشورات، وكتابة.",
      bg: "#e76f51",
      text: "light",
      span: "col-span-1",
    },
    {
      ar: "تطوير",
      en: "Development",
      desc: "React / Tailwind / APIs.",
      bg: "#b40d17",
      text: "light",
      span: "col-span-1",
    },
    {
      ar: "متجر",
      en: "Shop",
      desc: "منتجات وتجارب رقمية.",
      bg: "#d7b37a",
      text: "dark",
      span: "col-span-1",
    },
    {
      ar: "استشارات",
      en: "Consulting",
      desc: "استراتيجية، تدقيق، وتوجيه.",
      bg: "#3e4346",
      text: "light",
      span: "col-span-2",
    },
  ];

  return (
    <section className="w-full flex justify-center px-2 sm:px-8 pb-14">
      <div className="w-full max-w-[1000px]">
        {/* Header */}
        <div className="flex items-end justify-between mt-6 sm:mt-10 mb-4 sm:mb-6">
          <div>
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">Categories</div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
              }}>
              الأقسام
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70">
            <FlowerIcon color="#e8d7b4" small />
            <div className="text-xs tracking-[0.25em] uppercase">WEBSCHEMA</div>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
          {categories.map((c, idx) => (
            <CategoryCard key={idx} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ ar, en, desc, bg, text, span }) {
  const isDarkText = text === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <div
      className={[
        span || "col-span-1",
        "relative overflow-hidden",
        "p-6 sm:p-8",
        "min-h-[170px]",
        "flex flex-col justify-between",
        "border",
        border,
        "transition-transform duration-300 hover:-translate-y-0.5",
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      {/* soft shine */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.22), transparent 55%)",
        }}
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub}`}>{en}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small />
        </div>

        <div
          dir="rtl"
          className={`mt-4 text-2xl sm:text-3xl font-semibold ${fg}`}
          style={{
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
          }}>
          {ar}
        </div>

        <div className={`mt-3 text-sm leading-relaxed ${sub}`} dir="rtl">
          {desc}
        </div>
      </div>

      {/* bottom action row */}
      <div className={`relative mt-6 flex items-center justify-between ${sub}`}>
        <div className="text-xs tracking-[0.25em] uppercase">View</div>
        <div className="text-lg leading-none">→</div>
      </div>
    </div>
  );
}

/* ==================== ADDED: SHOWCASE SECTION ==================== */

function ShowcaseSection() {
  const items = [
    {
      title: "Identity Tiles",
      ar: "نماذج هوية",
      desc: "مجموعة صغيرة لعرض الشعار والألوان والأنماط.",
      bg: "#3e4346",
      tone: "light",
    },
    {
      title: "Landing UI",
      ar: "واجهة هبوط",
      desc: "تخطيط نظيف مع هرمية واضحة وتجربة سلسة.",
      bg: "#e3caa6",
      tone: "dark",
    },
    {
      title: "Social Kit",
      ar: "حزمة محتوى",
      desc: "قوالب منشورات وستوري جاهزة للاستخدام.",
      bg: "#e76f51",
      tone: "light",
    },
    {
      title: "Design System",
      ar: "نظام تصميم",
      desc: "مكوّنات، أزرار، حالات، وتوثيق سريع.",
      bg: "#d7b37a",
      tone: "dark",
    },
  ];

  return (
    <section className="w-full flex justify-center px-2 sm:px-8 pb-14">
      <div className="w-full max-w-[1000px]">
        {/* Header */}
        <div className="flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">Selected Work</div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
              }}>
              أعمال مختارة
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70">
            <div className="text-xs tracking-[0.25em] uppercase">GRID</div>
            <FlowerIcon color="#e8d7b4" small />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
          {items.map((it, idx) => (
            <ShowcaseCard key={idx} {...it} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({ title, ar, desc, bg, tone }) {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <div
      className={[
        "relative overflow-hidden",
        "p-6 sm:p-7",
        "min-h-[180px]",
        "flex flex-col justify-between",
        "border",
        border,
        "transition-transform duration-300 hover:-translate-y-0.5",
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(circle at 70% 25%, rgba(255,255,255,0.18), transparent 58%)",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub}`}>{title}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small />
        </div>

        <div
          dir="rtl"
          className={`mt-4 text-2xl font-semibold ${fg}`}
          style={{
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
          }}>
          {ar}
        </div>

        <div className={`mt-3 text-sm leading-relaxed ${sub}`} dir="rtl">
          {desc}
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub}`}>
        <div className="text-xs tracking-[0.25em] uppercase">Open</div>
        <div className="text-lg leading-none">↗</div>
      </div>
    </div>
  );
}

/* ==================== ADDED: PROCESS SECTION ==================== */

function ProcessSection() {
  const steps = [
    {
      k: "01",
      title: "Discovery",
      ar: "استكشاف",
      desc: "نحدد الهدف، الجمهور، والاتجاه العام.",
      bg: "#3e4346",
      tone: "light",
    },
    {
      k: "02",
      title: "Design",
      ar: "تصميم",
      desc: "نحوّل الفكرة لنظام بصري وتجربة واضحة.",
      bg: "#e3caa6",
      tone: "dark",
    },
    {
      k: "03",
      title: "Build",
      ar: "تنفيذ",
      desc: "تطوير مكوّنات وتجهيز ملفات التسليم.",
      bg: "#b40d17",
      tone: "light",
    },
    {
      k: "04",
      title: "Launch",
      ar: "إطلاق",
      desc: "مراجعة نهائية + دعم بعد الإطلاق.",
      bg: "#d7b37a",
      tone: "dark",
    },
  ];

  return (
    <section className="w-full flex justify-center px-2 sm:px-8 pb-14">
      <div className="w-full max-w-[1000px]">
        <div className="flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">Process</div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
              }}>
              كيف نشتغل
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70">
            <FlowerIcon color="#e8d7b4" small />
            <div className="text-xs tracking-[0.25em] uppercase">SIMPLE / CLEAN</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
          {steps.map((s, idx) => (
            <ProcessCard key={idx} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessCard({ k, title, ar, desc, bg, tone }) {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <div
      className={[
        "relative overflow-hidden",
        "p-6 sm:p-7",
        "min-h-[190px]",
        "flex flex-col justify-between",
        "border",
        border,
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: "radial-gradient(circle at 35% 25%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.35em] uppercase ${sub}`}>{title}</div>
          <div className={`text-xs tracking-[0.3em] uppercase ${sub}`}>{k}</div>
        </div>

        <div
          dir="rtl"
          className={`mt-4 text-2xl font-semibold ${fg}`}
          style={{
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
          }}>
          {ar}
        </div>

        <div className={`mt-3 text-sm leading-relaxed ${sub}`} dir="rtl">
          {desc}
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub}`}>
        <div className="text-xs tracking-[0.25em] uppercase">Step</div>
        <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small />
      </div>
    </div>
  );
}

/* ==================== ADDED: TESTIMONIALS SECTION ==================== */

function TestimonialsSection() {
  const quotes = [
    {
      name: "Client A",
      role: "Brand Owner",
      quote: "نظام بصري واضح ومرن. التسليم كان مرتب وسهل الاستخدام.",
      bg: "#3e4346",
      tone: "light",
      span: "sm:col-span-2",
    },
    {
      name: "Client B",
      role: "Product Lead",
      quote: "واجهة نظيفة، تجربة سلسة، والنتيجة ممتازة على الجوال.",
      bg: "#e3caa6",
      tone: "dark",
      span: "sm:col-span-1",
    },
    {
      name: "Client C",
      role: "Founder",
      quote: "تنفيذ سريع وتواصل ممتاز. التعديلات كانت دقيقة وواضحة.",
      bg: "#e76f51",
      tone: "light",
      span: "sm:col-span-1",
    },
  ];

  return (
    <section className="w-full flex justify-center px-2 sm:px-8 pb-14">
      <div className="w-full max-w-[1000px]">
        <div className="flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">Testimonials</div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
              }}>
              آراء العملاء
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70">
            <div className="text-xs tracking-[0.25em] uppercase">TRUST</div>
            <FlowerIcon color="#e8d7b4" small />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
          {quotes.map((q, idx) => (
            <TestimonialCard key={idx} {...q} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ name, role, quote, bg, tone, span }) {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <div
      className={[
        span || "sm:col-span-1",
        "relative overflow-hidden",
        "p-6 sm:p-8",
        "min-h-[190px]",
        "flex flex-col justify-between",
        "border",
        border,
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub}`}>{role}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small />
        </div>

        <div
          dir="rtl"
          className={`mt-4 text-sm leading-relaxed ${sub}`}
          style={{
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
          }}>
          “{quote}”
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub}`}>
        <div className={`text-xs tracking-[0.25em] uppercase ${sub}`}>{name}</div>
        <div className={`text-xs tracking-[0.25em] uppercase ${sub}`}>★ ★ ★ ★ ★</div>
      </div>
    </div>
  );
}

/* ==================== ADDED: FAQ SECTION ==================== */

function FaqSection() {
  const faqs = [
    {
      qEn: "What do you deliver?",
      qAr: "وش راح أستلم؟",
      a: "ملفات الهوية (SVG/PNG/PDF)، دليل استخدام بسيط، وأصول التصميم. وإذا كان فيه تطوير: مشروع React/Tailwind مرتب.",
      bg: "#e3caa6",
      tone: "dark",
    },
    {
      qEn: "How long does it take?",
      qAr: "كم المدة؟",
      a: "حسب النطاق، غالباً من أسبوع إلى ثلاثة. المشاريع الصغيرة أسرع.",
      bg: "#3e4346",
      tone: "light",
    },
    {
      qEn: "Can we start with an audit?",
      qAr: "نقدر نبدأ بتدقيق؟",
      a: "أكيد. تدقيق سريع يعطيك ملاحظات واضحة وخطة تحسين قبل التنفيذ.",
      bg: "#b40d17",
      tone: "light",
    },
  ];

  return (
    <section className="w-full flex justify-center px-2 sm:px-8 pb-16">
      <div className="w-full max-w-[1000px]">
        <div className="flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">FAQ</div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
              }}>
              أسئلة شائعة
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70">
            <FlowerIcon color="#e8d7b4" small />
            <div className="text-xs tracking-[0.25em] uppercase">HELP</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
          {faqs.map((f, idx) => (
            <FaqCard key={idx} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqCard({ qEn, qAr, a, bg, tone }) {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <div
      className={[
        "relative overflow-hidden",
        "p-6 sm:p-8",
        "min-h-[210px]",
        "flex flex-col justify-between",
        "border",
        border,
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub}`}>{qEn}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small />
        </div>

        <div
          dir="rtl"
          className={`mt-4 text-xl font-semibold ${fg}`}
          style={{
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
          }}>
          {qAr}
        </div>

        <div
          dir="rtl"
          className={`mt-3 text-sm leading-relaxed ${sub}`}
          style={{
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
          }}>
          {a}
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub}`}>
        <div className="text-xs tracking-[0.25em] uppercase">Details</div>
        <div className="text-lg leading-none">→</div>
      </div>
    </div>
  );
}

/* ==================== ADDED: FOOTER ==================== */

function Footer() {
  return (
    <footer className="w-full flex justify-center px-2 sm:px-8 pb-10">
      <div className="w-full max-w-[1000px] border-t border-white/10 pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
          {/* Brand */}
          <div className="p-6 border border-white/10 bg-[#0b0b0b]">
            <div className="flex items-center justify-between">
              <div className="text-xs tracking-[0.35em] uppercase text-white/60">WEBSCHEMA</div>
              <FlowerIcon color="#e8d7b4" small />
            </div>

            <div
              dir="rtl"
              className="mt-4 text-2xl font-semibold text-[#e8d7b4]"
              style={{
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
              }}>
              ويب سكيما
            </div>

            <div className="mt-3 text-sm text-white/70 leading-relaxed">
              Minimal grids, clear systems, and modern execution.
            </div>
          </div>

          {/* Links */}
          <div className="p-6 border border-white/10 bg-[#0b0b0b]">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">Links</div>

            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span dir="rtl">الرئيسية</span>
                <span className="text-white/40">→</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span dir="rtl">نبذة</span>
                <span className="text-white/40">→</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span dir="rtl">تواصل</span>
                <span className="text-white/40">→</span>
              </li>
              <li className="flex items-center justify-between">
                <span dir="rtl">المعرض</span>
                <span className="text-white/40">→</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="p-6 border border-white/10 bg-[#0b0b0b]">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60">Contact</div>

            <div className="mt-5 space-y-3 text-sm text-white/75">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>Email</span>
                <span className="text-white/60">webschema@outlook.com</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>Phone</span>
                <span className="text-white/60">+965 98909936</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Instagram</span>
                <span className="text-white/60">@webschema</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-white/50">
              <div className="text-xs tracking-[0.25em] uppercase">
                © {new Date().getFullYear()}
              </div>
              <FlowerIcon color="#e8d7b4" small />
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-white/40 tracking-[0.3em] uppercase">
          Built with love
        </div>
      </div>
    </footer>
  );
}

/* -------------------- LEFT MENU -------------------- */

function MenuPanel() {
  return (
    <div className="w-full h-full flex flex-col justify-between text-[#2c2c2c]">
      <div className="flex items-center justify-between">
        <div className="text-sm tracking-[0.3em] uppercase opacity-90">Menu</div>
        <FlowerIcon color="#8b0015" small />
      </div>

      <div className="mt-10 flex-1 flex flex-col justify-center">
        <ul className="space-y-5 text-xl font-semibold">
          <li className="flex items-center justify-between border-b border-black/20 pb-3">
            <span className="text-xl opacity-70">الرئيسية</span>
          </li>
          <li className="flex items-center justify-between border-b border-black/20 pb-3">
            <span className="text-xl opacity-70">نبذة</span>
          </li>
          <li className="flex items-center justify-between border-b border-black/20 pb-3">
            <span className="text-xl opacity-70">تواصل</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-xl opacity-70">المعرض</span>
          </li>
        </ul>
      </div>

      <div className="pt-8 border-t border-black/20 text-xs opacity-80">
        <div className="tracking-wide"> WEBSCHEMA</div>
        <div className="mt-1 opacity-70">© {new Date().getFullYear()}</div>
      </div>
    </div>
  );
}

/* -------------------- ABOUT / CONTACT CARDS -------------------- */

function InfoCard({ title, subtitle }) {
  return (
    <div className="text-center text-[#e8d7b4]">
      <div className="flex items-center justify-center gap-3">
        <FlowerIcon color="#e8d7b4" small />
        <div className="text-xl font-semibold tracking-wide">{title}</div>
      </div>

      <div
        dir="rtl"
        className="mt-3 text-sm opacity-90"
        style={{
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
        }}>
        {subtitle}
      </div>

      <div className="mt-6 text-xs leading-relaxed opacity-80 max-w-[220px] mx-auto whitespace-pre-line">
        {title === "About"
          ? "A minimal brand grid inspired by traditional motifs, presenting identity tiles in a bento layout."
          : "Email: hello@hossam.house\nPhone: +966 00 000 0000\nInstagram: @hossamhouse"}
      </div>
    </div>
  );
}

/* -------------------- Brand Text -------------------- */

function BrandText({ dark = false, light = false, large = false }) {
  const textColor = dark ? "text-[#2c2c2c]" : "text-[#e8d7b4]";

  return (
    <div className={`text-center ${textColor}`}>
      <div
        dir="rtl"
        className={`${large ? "text-4xl" : "text-2xl"} font-semibold`}
        style={{
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, "Noto Kufi Arabic", sans-serif',
        }}>
        ويب سكيما
      </div>

      <div
        className={`${large ? "text-2xl mt-4" : "text-lg mt-2"} tracking-wide`}
        style={{ fontFamily: "serif" }}>
        WEBSCHEMA
      </div>

      <div className="mt-4 flex justify-center">
        <FlowerIcon color={dark ? "#2c2c2c" : "#e8d7b4"} small />
      </div>
    </div>
  );
}

/* -------------------- Flower Icon -------------------- */

function FlowerIcon({ color = "#000", small = false }) {
  const size = small ? "w-8 h-8" : "w-20 h-20";
  const petal = small ? "w-2.5 h-5" : "w-3 h-6";

  return (
    <div className={`relative ${size} flex items-center justify-center`}>
      {[0, 45, 90, 135].map((rotate, i) => (
        <div
          key={i}
          className={`absolute ${petal}`}
          style={{
            backgroundColor: color,
            transform: `rotate(${rotate}deg)`,
            clipPath: "polygon(50% 0%, 100% 100%, 50% 80%, 0% 100%)",
          }}
        />
      ))}
    </div>
  );
}
