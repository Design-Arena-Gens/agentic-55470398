import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
    "./src/app/**/*.{ts,tsx,mdx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#6C63FF",
          dark: "#5147E9",
          light: "#DAD7FF"
        }
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", ...fontFamily.sans],
        display: ["var(--font-rubik)", ...fontFamily.sans]
      },
      backgroundImage: {
        "grid-light":
          "radial-gradient(circle at 1px 1px, rgba(108, 99, 255, 0.18) 1px, transparent 0)",
        "grid-dark":
          "radial-gradient(circle at 1px 1px, rgba(218, 215, 255, 0.12) 1px, transparent 0)"
      }
    }
  }
};

export default config;
