/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2459C5',
          blueDark: '#1A449C',
          blueLight: '#3B74E8',
          yellow: '#FFD928',
          yellowDark: '#E5BE0E',
          yellowSoft: '#FFF2A6',
          navy: '#101B42',
          navyDeep: '#091029',
          navySoft: '#19285E',
          white: '#FFFFFF',
          offwhite: '#F4F7FC',
        },
      },
      fontFamily: {
        display: ['"Syne"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'brand-glow': '0 20px 60px -15px rgba(36, 89, 197, 0.45)',
        'yellow-glow': '0 14px 40px -10px rgba(255, 217, 40, 0.5)',
        'card-3d': '0 30px 70px -20px rgba(9, 16, 41, 0.35)',
        'glass': '0 8px 32px rgba(9, 16, 41, 0.18)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 70% at 65% 45%, rgba(36, 89, 197, 0.55) 0%, rgba(16, 27, 66, 0.92) 55%, #091029 100%)',
        'royal-mesh':
          'radial-gradient(circle at 15% 20%, rgba(59, 116, 232, 0.35) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(255, 217, 40, 0.14) 0%, transparent 40%), linear-gradient(135deg, #101B42 0%, #19367B 55%, #101B42 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -14px, 0) rotate(1.2deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, 12px, 0) rotate(-1.5deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
