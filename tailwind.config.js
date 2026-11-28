/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FAF9F6',
        champagne: '#F1E9DF',
        beige: '#DCCDBB',
        blush: '#F2DFE1',
        taupe: {
          DEFAULT: '#574D48',
          deep: '#3E3632',
          muted: '#7B6F69',
          soft: '#9C8F88',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.2em',
        wideEditorial: '0.28em',
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(87, 77, 72, 0.10)',
        editorialSoft: '0 12px 32px -12px rgba(87, 77, 72, 0.08)',
        modal: '0 32px 90px -20px rgba(45, 38, 35, 0.38)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

