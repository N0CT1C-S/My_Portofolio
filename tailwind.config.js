/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090D',
        slateNight: '#11131A',
        moonSilver: '#D8DCE8',
        mutedSilver: '#858B9B',
        ancientGold: '#B99A61',
        ivorySuit: '#F6F5F1',
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        wideTitle: '0.08em',
      },
    },
  },
  plugins: [],
};
