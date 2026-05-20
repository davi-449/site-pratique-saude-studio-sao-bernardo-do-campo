/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e5ebe6',
          200: '#cedcd1',
          300: '#aac2b1',
          400: '#7fa18a',
          500: '#5f846c',
          600: '#4a6955',
          700: '#3d5547',
          800: '#33453b',
          900: '#2c3932',
          950: '#171f1b',
        },
      },
    },
  },
  plugins: [],
}
