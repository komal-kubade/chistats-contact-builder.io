/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colors sampled from the reference design — do not change
        brandPurple: "#4B39EF",     // hero background solid
        brandPurpleLight: "#5B49FF",
        footerNavy: "#221C49",      // footer background
        footerNavyTop: "#28214F",
        btnOrange: "#F0923D",       // submit button
        btnOrangeHover: "#E07F27",
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
