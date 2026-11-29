/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './pages/**/*.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['cormorant-garamond', 'serif'],
        script: ['alex-brush', 'sans-serif'],
        sans: ['montserrat', 'sans-serif'],
        alt: ['montserrat-alternates', 'sans-serif']
      },
      colors: {
        vtr: {
          reseda: '#7E8C69',
          sage: '#9CAD8C',
          champagne: '#ECE0DA',
          tearose: '#F1C8CB',
          blossom: '#F6B0BB',
          cream: '#F9F5F2',
          ink: '#2D3428',
          muted: '#616A5A',
          bark: '#4B4043'
        }
      },
      boxShadow: {
        soft: '0 20px 45px rgba(126, 140, 105, 0.14)',
        rose: '0 20px 45px rgba(212, 130, 146, 0.18)',
        card: '0 10px 26px rgba(45, 52, 40, 0.09)'
      }
    }
  },
  plugins: []
};
