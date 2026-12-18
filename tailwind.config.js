/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Ask: cool graph-paper white. Rewind: warm album paper.
        ivory: "#F4F5F2",
        paper: "#F2ECE1",
        "paper-deep": "#E8DFCF",
        ink: { DEFAULT: "#16181D", soft: "#3F434B", muted: "#5F646D" },
        line: { DEFAULT: "#DCDFE2", strong: "#C3C8CE" },
        // Cobalt + garnet (blaugrana), gold from Palembang songket.
        cobalt: { DEFAULT: "#2F55F4", dark: "#1F3FC7", wash: "#E7ECFF" },
        garnet: { DEFAULT: "#A3123A", dark: "#8A0F31", wash: "#F6E2E8" },
        gold: { DEFAULT: "#C8962B", wash: "#F6ECD4" },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: { column: "720px" },
    },
  },
  plugins: [],
};
