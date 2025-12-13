/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      /* 🎨 Colores — Donalia */
      colors: {
        /* 🌞 LIGHT MODE ------------------------------------------------ */

        // Primary
        primary: "#6DBFAF",
        "primary-dark": "#4E998F",
        "primary-light": "#D9F1EB",
        "primary-ultra": "#F2FAF8",

        // Backgrounds
        "bg-base": "#FAFCFB",
        "bg-section": "#F3F7F6",
        surface: "#FFFFFF",

        // Text
        "text-primary": "#2D3A39",
        "text-secondary": "#6B7775",
        placeholder: "#9AA7A4",

        // Buttons
        "btn-primary": "#6DBFAF",
        "btn-primary-hover": "#4E998F",
        "btn-primary-active": "#3D7770",

        "btn-secondary": "#D9F1EB",
        "btn-secondary-border": "#6DBFAF",
        "btn-secondary-text": "#4E998F",
        "btn-secondary-hover": "#CBEAE3",

        // Grays
        gray100: "#EEF1F1",
        gray200: "#D9DEDD",
        gray300: "#C3C9C7",
        gray400: "#9AA7A4",
        gray500: "#6B7775",

        // States
        error: "#E06767",
        warning: "#F5C76B",
        success: "#6DBFAF",

        /* 🌙 DARK MODE ------------------------------------------------- */

        // Primary
        "dark-primary": "#4A8F83",
        "dark-primary-dark": "#3A7268",
        "dark-primary-light": "#6DBFAF",
        "dark-primary-ultra": "#D9F1EB",

        // Backgrounds
        "dark-bg-base": "#0F1414",
        "dark-bg-section": "#182020",
        "dark-surface": "#1C2423",

        // Text
        "dark-text-primary": "#F2F5F5",
        "dark-text-secondary": "#B3C0BE",
        "dark-placeholder": "#738380",

        // Buttons
        "dark-btn-primary": "#4A8F83",
        "dark-btn-primary-hover": "#3A7268",
        "dark-btn-primary-active": "#2A544D",

        "dark-btn-secondary": "#1C2423",
        "dark-btn-secondary-border": "#4A8F83",
        "dark-btn-secondary-text": "#4A8F83",
        "dark-btn-secondary-hover": "#24302F",

        // Grays
        "dark-gray100": "#1A1F1F",
        "dark-gray200": "#232A2A",
        "dark-gray300": "#2E3736",
        "dark-gray400": "#5C6A68",
        "dark-gray500": "#8FA09E",

        // States
        "dark-error": "#E06767",
        "dark-warning": "#F5C76B",
        "dark-success": "#4A8F83",
      },

      /* 🔤 Tipografía — Donalia Tokens */
      fontFamily: {
        inter: ["Inter"],
      },
      spacing: {
        // Base scale
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "40px",

        // Semantic tokens
        screen: "24px",
        card: "16px",
        section: "32px",
        stack: "12px",
        inline: "8px",
        button: "12px",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      // Borders
      "border-base": "#D9DEDD",
      "border-soft": "#EEF1F1",
      "border-strong": "#9AA7A4",
      boxShadow: {
        xs: "0 1px 2px rgba(0, 0, 0, 0.04)",
        sm: "0 2px 6px rgba(0, 0, 0, 0.06)",
        md: "0 6px 16px rgba(0, 0, 0, 0.08)",
        lg: "0 12px 32px rgba(0, 0, 0, 0.12)",
      },

      fontSize: {
        // Headings
        h1: ["32px", { lineHeight: "40px", fontWeight: "600" }],
        h2: ["24px", { lineHeight: "32px", fontWeight: "600" }],
        h3: ["20px", { lineHeight: "28px", fontWeight: "500" }],
        h4: ["16px", { lineHeight: "24px", fontWeight: "500" }],

        // Body
        body: ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        caption: ["12px", { lineHeight: "16px", fontWeight: "500" }],
      },
    },
  },
  plugins: [],
};
