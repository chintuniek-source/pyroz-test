/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.tsx", "./pages/**/*.tsx"],
  theme: {
    borderRadius: {
      none: "0px",
      sm: "calc(var(--radius) - 4px)",
      DEFAULT: "var(--radius)",
      md: "var(--radius)",
      lg: "calc(var(--radius) + 4px)",
      xl: "calc(var(--radius) + 8px)",
      full: "9999px",
    },
    fontFamily: {
      sans: ["Inter", "sans-serif"],
      serif: ["Playfair Display", "serif"],
      display: ["Outfit", "sans-serif"],
    },
    extend: {
      aspectRatio: {
        "portrait": "3/4",
      },
      colors: {
        "dark-bg": "var(--color-dark-bg)",
        "dark-surface": "var(--color-dark-surface)",
        "dark-accent": "var(--color-dark-accent)",
        "dark-text": "var(--color-dark-text)",
        "accent-1": "var(--color-accent-1)",
        "surface-1": "var(--color-surface-1)",
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "brand-primary": "var(--color-brand-primary)",
        "border-1": "var(--color-border)",
      },
      spacing: {
        28: "7rem",
      },
      letterSpacing: {
        tighter: "-.04em",
      },
      lineHeight: {
        tight: 1.2,
      },
      fontSize: {
        "5xl": "2.5rem",
        "6xl": "2.75rem",
        "7xl": "4.5rem",
        "8xl": "6.25rem",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
