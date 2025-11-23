/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mano: {
          bg: "#FAF7F2",
          text: "#3A3A2F",
          muted: "#5C5C52",
          primary: "#C08F6C",
          border: "#E8E2DA",
        },
      },
    },
  },
  plugins: [],
};
