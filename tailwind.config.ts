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
      // Animations the tools use (WebRTC Hub, Color Generator). Same easing
      // as the rest of the site, no overshoot; styles/site.css stills them
      // for visitors who ask for reduced motion.
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "none" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "none" },
        },
        "fade-in-out": {
          "0%, 100%": { opacity: "0" },
          "15%, 85%": { opacity: "1" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%, 60%": { transform: "translateX(-6px)" },
          "40%, 80%": { transform: "translateX(6px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 300ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "slide-up": "slide-up 400ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "fade-in-out": "fade-in-out 2s ease-in-out both",
        shake: "shake 400ms ease-in-out",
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
