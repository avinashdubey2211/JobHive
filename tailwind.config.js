/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  important: '#root',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          500: '#2563eb',
          600: '#1d55d8',
          700: '#1a44b0',
        },
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.07)',
        hover: '0 8px 30px rgba(37,99,235,0.15)',
      },
    },
  },
  plugins: [],
};
