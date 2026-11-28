/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0edff',
          100: '#e0daff',
          200: '#c1b5ff',
          300: '#a291ff',
          400: '#836cff',
          500: '#6C5CE7',
          600: '#5649b9',
          700: '#41378b',
          800: '#2b255c',
          900: '#16122e',
        },
        mint: {
          500: '#00CEC9',
          600: '#00a5a1',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6C5CE7 0%, #00CEC9 100%)',
      },
    },
  },
  plugins: [],
}
