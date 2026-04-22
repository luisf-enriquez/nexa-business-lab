import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-montserrat)", "sans-serif"],
        serif: ["var(--font-cinzel)", "serif"],
      },
      colors: {
        "deep-navy": "#0B1229",
        "royal-purple": "#6A00FF",
        "magenta-glow": "#FF2D95",
        "sunset-gold": "#F5C46A",
        "soft-champagne": "#F7EADC",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
