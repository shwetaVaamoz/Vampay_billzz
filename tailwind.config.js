/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "320px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px", // laptops & large monitors
        "3xl": "1920px", // Full HD TV
        "4xl": "2560px", // 2K / QHD TV
        "5xl": "3840px",
      },
      fontFamily: {
        clash: ['"Clash Display"', "sans-serif"],
      },
      colors: {
        primary: "#7CFBBA",
        primaryHover: "#C9FF53",
        secondary: "#ECFE92",
        tertiary: "#69BAF6",
        background: "#ffffff",
        textPrimary: "#000000",
        textSecondary: "#989898",
      },
      backgroundImage: {
        "custom-radial": `
        radial-gradient(circle at center, #76FDB7 0%, rgba(136,254,146,0.4) 20%, rgba(236,254,146,0.1) 60%, transparent 80%)
      `,
        homeBg: "url('src/assets/homebg1.svg')",
        bannerBg: "url('src/assets/bannerbg.svg')",
        dignoalBg: "url('src/assests/homebg2.svg')",
      },
      boxShadow: {
        subtle: "2px 4px 8px rgba(0, 0, 0, 0.08)",
      },
      keyframes: {
        hoverMove: {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
          "100%": { transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        floatHover: {
          "0%": { transform: "translateY(0) scale(1) rotate(0deg)" },
          "100%": { transform: "translateY(-8px) scale(1.05) rotate(3deg)" },
        },
      },
      animation: {
        hoverLoop: "hoverMove 2s ease-in-out infinite",
        fade: "fadeIn 0.6s ease-in-out",
      },
    },
  },
  plugins: [],
};
