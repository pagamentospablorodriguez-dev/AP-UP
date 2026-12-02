/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#09090B',
          900: '#0C0C0E',
          850: '#101014',
          800: '#121216',
          750: '#16161B',
          700: '#1C1C22',
          600: '#26262E',
        },
        gold: {
          300: '#F0D48A',
          400: '#E5B94C',
          500: '#D4A843',
          600: '#B48A2E',
          700: '#8F6C22',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        funnel: '42rem',
      },
    },
  },
  plugins: [],
};
