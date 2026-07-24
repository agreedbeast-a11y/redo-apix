import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1120px",
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF5EC",
          200: "#F3EADA",
          300: "#EBDDC3",
        },
        clay: {
          50: "#FBF4EE",
          100: "#F5E3D3",
          200: "#E9C4A2",
          300: "#DDA26F",
          400: "#CC8148",
          500: "#B8663A",
          600: "#95502C",
          700: "#733D22",
          800: "#502B18",
          900: "#331B0F",
        },
        forest: {
          50: "#F1F5F0",
          100: "#DCE6D8",
          200: "#B8CDB0",
          300: "#8FAF83",
          400: "#6B9059",
          500: "#4F7440",
          600: "#3E5C32",
          700: "#2F4726",
          800: "#20321A",
          900: "#141F10",
        },
        ink: {
          50: "#F6F5F3",
          100: "#E7E4DF",
          400: "#8A8378",
          500: "#6B655A",
          700: "#3B362E",
          800: "#28241E",
          900: "#1A1712",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem",
        "3xl": "2.25rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(51, 27, 15, 0.04), 0 12px 32px rgba(51, 27, 15, 0.06)",
        lift: "0 8px 24px rgba(51, 27, 15, 0.08), 0 24px 48px rgba(51, 27, 15, 0.10)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
