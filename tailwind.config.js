/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        manrope: ["Manrope"],
        webschema: ["webschema"],
        arabic: ["arabic"],
        suls: ["Suls"],
        // --- NOVA design system ---
        display: ['"Inter Tight"', "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
        editorial: ['"Instrument Serif"', "Georgia", "serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#0A0A0B",
          deep: "#050506",
          soft: "#141416",
          line: "#232326",
        },
        paper: {
          DEFAULT: "#F3F2ED",
          pure: "#FBFAF7",
          dim: "#E4E2DA",
        },
        volt: {
          DEFAULT: "#C8FF2E",
          dim: "#A5D625",
          deep: "#1F2A05",
        },
        smoke: {
          400: "#8A8A8F",
          500: "#6C6C72",
          600: "#4A4A50",
        },
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter2: "-0.03em",
        label: "0.16em",
        widelabel: "0.24em",
      },
      fontSize: {
        "10": ["0.625rem", { lineHeight: "1" }],
        "11": ["0.6875rem", { lineHeight: "1" }],
      },
      transitionTimingFunction: {
        nova: "cubic-bezier(0.16, 1, 0.3, 1)",
        novaIn: "cubic-bezier(0.7, 0, 0.84, 0)",
      },
      screens: {
        xs: "400px",
        "3xl": "1800px",
      },
      maxWidth: {
        edge: "1760px",
      },
      keyframes: {
        "nova-marquee": {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "nova-float": {
          "0%,100%": { transform: "translate3d(0,-1.2%,0)" },
          "50%": { transform: "translate3d(0,1.2%,0)" },
        },
        "nova-shimmer": {
          "100%": { transform: "translateX(100%)" },
        },
        "nova-blink": {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.15" },
        },
      },
      animation: {
        marquee: "nova-marquee 34s linear infinite",
        "marquee-fast": "nova-marquee 18s linear infinite",
        float: "nova-float 7s ease-in-out infinite",
        shimmer: "nova-shimmer 1.6s infinite",
        blink: "nova-blink 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
