/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        Rubik: ["Rubik", "sans-serif"],
        Montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        brainwaveBlue: "#473BF0",
        brainwaveGreen: "#68D585",
        brainwaveNavy: "#161C2D",
      },
      textSize: {
        logoSize: "28px",
        listSize: "15px",
        buttonSize: "17px",
        h1Size: "48px",
        pSize: "19px",
      },
    },
  },

  plugins: [],
};
