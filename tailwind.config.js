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
        gray: { 50: '#f5f5f7', 100: '#f0f0f3', 200: '#e3e3e8', 500: '#6b6b70', 600: '#55555a', 700: '#424245', 800: '#1d1d1f', 900: '#1d1d1f' },
        red: { 600: '#E2001A', 700: '#B50015' },
      },
      // schaduwen in de tint van de donkere merkkleur in plaats van zwart
      boxShadow: {
        sm: '0 1px 2px rgb(17 24 39 / 0.06)',
        md: '0 4px 14px rgb(17 24 39 / 0.10)',
        lg: '0 8px 24px rgb(17 24 39 / 0.14)',
      },
      fontFamily: {
        sans: ['var(--systeem)'],
        display: ['var(--systeem)'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}