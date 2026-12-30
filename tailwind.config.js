/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './content/**/*.{md,mdx}'],
  theme: {
    extend: {
      colors: {
        'brand-red': '#E2001A',
        'brand-red-dark': '#B50015',
        'bol-blue': '#0000A4',
        // red-600/700 in de pagina's is hetzelfde rood als het merk
        red: { 600: '#E2001A', 700: '#B50015' },
      },
      // schaduwen in de tint van de donkere merkkleur in plaats van zwart
      boxShadow: {
        sm: '0 1px 2px rgb(17 24 39 / 0.06)',
        md: '0 4px 14px rgb(17 24 39 / 0.10)',
        lg: '0 8px 24px rgb(17 24 39 / 0.14)',
      },
      fontFamily: {
        sans: ['var(--font-barlow)', 'Helvetica Neue', 'sans-serif'],
        display: ['var(--font-barlow-condensed)', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}