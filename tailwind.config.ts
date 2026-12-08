import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: v("--brand"), deep: v("--brand-deep"), soft: v("--brand-soft") },
        accent: { DEFAULT: v("--accent"), soft: v("--accent-soft") },
        ivory: { DEFAULT: v("--ivory"), dim: v("--ivory-dim") },
        ink: { DEFAULT: v("--ink"), soft: v("--ink-soft"), mute: v("--ink-mute") },
        line: v("--line"),
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.9rem, 7.2vw, 6.6rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(2.3rem, 4.8vw, 4.2rem)", { lineHeight: "1.04", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.8rem, 3.2vw, 2.8rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-sm": ["clamp(1.35rem, 2vw, 1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        lede: ["clamp(1.08rem, 1.4vw, 1.3rem)", { lineHeight: "1.6" }],
      },
      letterSpacing: { eyebrow: "0.18em" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      boxShadow: {
        soft: "0 1px 2px rgb(16 24 40 / 0.04), 0 8px 24px -8px rgb(16 24 40 / 0.10)",
        lift: "0 2px 4px rgb(16 24 40 / 0.04), 0 24px 48px -16px rgb(16 24 40 / 0.22)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 40s linear infinite" },
    },
  },
  corePlugins: { container: false }, // custom .container defined in globals.css
  plugins: [],
};
export default config;
