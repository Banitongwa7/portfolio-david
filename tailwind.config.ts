import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // The site's coral as a Tailwind scale (styles/site.css holds the tokens).
        accent: {
          50: "#fef4f1",
          100: "#fde6df",
          200: "#fbcbbd",
          300: "#f7a28e",
          400: "#f27a5e",
          500: "#e85d3e",
          600: "#c9472b",
          700: "#a63a22",
          800: "#86311f",
          900: "#6e2c1e",
        },
      },
      keyframes: {
        pop: {
          "0%": { transform: "scale(.6)", opacity: "0" },
          "60%": { transform: "scale(1.15)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        pop: "pop 260ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('@tailwindcss/typography'),
  ],
} satisfies Config;
