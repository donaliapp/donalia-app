/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],

  darkMode: "class",

  // 👇 ESTO ES LO QUE FALTABA
  safelist: [
    "text-h1",
    "text-h2",
    "text-h3",
    "text-h4",
    "text-body",
    "text-body-sm",
    "text-caption",
    "text-button",
  ],

  theme: {
    extend: {
      /* 🎨 SEMANTIC COLORS — DONALIA */
      colors: {
        /* Brand */
        primary: "#6DBFAF",
        "primary-hover": "#4E998F",
        "primary-active": "#3D7770",
        "primary-soft": "#D9F1EB",
        "primary-ultra": "#F2FAF8",

        /* Backgrounds */
        background: "#FAFCFB",
        section: "#F3F7F6",
        surface: "#FFFFFF",

        /* Text */
        foreground: "#2D3A39",
        muted: "#6B7775",
        placeholder: "#9AA7A4",

        /* States */
        error: "#E06767",
        warning: "#F5C76B",
        success: "#6DBFAF",

        /* Borders */
        border: {
          DEFAULT: "#D9DEDD",
          soft: "#EEF1F1",
          strong: "#9AA7A4",
        },

        /* 🌙 DARK MODE */
        dark: {
          primary: "#4A8F83",
          "primary-hover": "#3A7268",
          "primary-active": "#2A544D",
          "primary-soft": "#6DBFAF",

          background: "#0F1414",
          section: "#182020",
          surface: "#1C2423",

          foreground: "#F2F5F5",
          muted: "#B3C0BE",
          placeholder: "#738380",

          border: {
            DEFAULT: "#232A2A",
            soft: "#1A1F1F",
            strong: "#5C6A68",
          },
        },
      },

      /* 🔤 TYPOGRAPHY */
      fontFamily: {
        inter: ["Inter"],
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

        // 👇 CLAVE PARA BUTTON
        button: ["16px", { lineHeight: "20px", fontWeight: "600" }],
      },

      /* 📏 SPACING TOKENS */
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "40px",

        screen: "24px",
        card: "16px",
        section: "32px",
        stack: "12px",
        inline: "8px",
        button: "12px",
      },

      /* ⭕ RADII */
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },

      /* 🌫 SHADOWS */
      boxShadow: {
        xs: "0 1px 2px rgba(0,0,0,0.04)",
        sm: "0 2px 6px rgba(0,0,0,0.06)",
        md: "0 6px 16px rgba(0,0,0,0.08)",
        lg: "0 12px 32px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
