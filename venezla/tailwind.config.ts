import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0d0d10",
          soft: "#3a3a42",
          muted: "#71717a"
        },
        paper: {
          DEFAULT: "#f7f6f3",
          card: "#ffffff",
          soft: "#efece6"
        },
        brand: {
          DEFAULT: "#ff4d2d",
          dark: "#e23c1f",
          soft: "#ffe9e2",
          ink: "#7a1f0e"
        },
        line: "#e6e3dd"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"]
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem"
      },
      boxShadow: {
        soft: "0 2px 8px rgba(13,13,16,0.05), 0 12px 32px rgba(13,13,16,0.06)",
        lift: "0 18px 50px rgba(13,13,16,0.14)"
      },
      maxWidth: {
        content: "1400px"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both"
      }
    }
  },
  plugins: []
};

export default config;
