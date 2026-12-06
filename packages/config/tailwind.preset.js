/**
 * Tailwind preset bersama untuk semua app frontend.
 * Include warna brand Cahaya Addaroin + dark mode.
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f9f4',
          100: '#dcefe2',
          200: '#bbdfc7',
          300: '#8ec8a4',
          400: '#5cab7d',
          500: '#3a8f60',
          600: '#2a724b',
          700: '#235b3d',
          800: '#1d4832',
          900: '#193b2a',
          950: '#0c2118',
        },
        accent: {
          50:  '#fffaeb',
          100: '#fef0c7',
          200: '#fde08a',
          300: '#fbcb4d',
          400: '#f9b424',
          500: '#f3920c',
          600: '#d76e07',
          700: '#b24e0a',
          800: '#913e10',
          900: '#783411',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
        arabic: ['var(--font-arabic)', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
