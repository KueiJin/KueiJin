/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0E0B08',
        surface: '#1A1410',
        bone: '#E8DCC4',
        copper: '#B8642D',
        ember: '#E8893A',
        jade: '#3F5A3E',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter Tight"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ritual: '0.32em',
      },
    },
  },
  plugins: [],
};
