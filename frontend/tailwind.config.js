/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      colors: {
        surface: {
          950: "#07111f",
          900: "#0d1726"
        },
        accent: {
          cyan: "#56d5ff",
          coral: "#ff845d",
          lime: "#b6ff8a",
          gold: "#ffd166"
        }
      },
      boxShadow: {
        neon: "0 0 30px rgba(86, 213, 255, 0.25)"
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at top left, rgba(255,132,93,0.35), transparent 30%), radial-gradient(circle at bottom right, rgba(86,213,255,0.25), transparent 40%), linear-gradient(135deg, #f4efe6 0%, #fcfaf8 100%)",
        "mesh-dark":
          "radial-gradient(circle at top left, rgba(255,132,93,0.25), transparent 28%), radial-gradient(circle at bottom right, rgba(86,213,255,0.18), transparent 35%), linear-gradient(135deg, #07111f 0%, #0f2235 100%)"
      }
    }
  },
  plugins: []
};
