/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        wsBlue: "#003366",
        wsGold: "#f9b234",
        wsGray: "#f5f5f5",
      },
    },
  },
  plugins: [],
};


