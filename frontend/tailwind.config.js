/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f4ff",
          100: "#dbe4ff",
          500: "#5b6ee8",
          600: "#4855d1",
          700: "#3a44a8",
        },
      },
    },
  },
  plugins: [],
};
