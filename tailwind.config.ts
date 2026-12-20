import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          pink: {
            DEFAULT: "#D093B0",
            50: "#FAF2F6",
            100: "#F5E6ED",
            200: "#ECD0DD",
            300: "#DFB3C8",
            400: "#D093B0", // Base brand pink
            500: "#BC7A9B",
            600: "#A25F81",
            700: "#834A67",
            800: "#65374E",
            900: "#492637",
          },
          beige: {
            DEFAULT: "#D8BF9F",
            50: "#FAF7F2",
            100: "#F5EFE7",
            200: "#ECDFCF",
            300: "#E3CFB7",
            400: "#D8BF9F", // Base brand beige
            500: "#C2A37E",
            600: "#A68661",
            700: "#866948",
            800: "#654E34",
            900: "#463522",
          },
        },
        neutral: {
          surface: "#FAF8F5",
          border: "#E8E2DE",
          muted: "#8C8286",
          body: "#5C5457",
          dark: "#1F1B1D",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;

