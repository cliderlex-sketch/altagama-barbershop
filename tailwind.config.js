/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#f9f4e8',
          200: '#f1e4c7',
          300: '#e7cf9e',
          400: '#dcb873',
          500: '#d4af37', // Gold base
          600: '#be952b',
          700: '#9b7324',
          800: '#7f5c23',
          900: '#6a4d22',
          950: '#3d290f',
        },
        dark: {
          bg: '#0a0a0a',
          surface: '#121212',
          card: '#171717',
          cardHover: '#1f1f22',
          border: '#262626',
          borderLight: '#383838'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4af37 0%, #f6e27a 50%, #b8860b 100%)',
        'gold-shine': 'linear-gradient(90deg, #b8860b, #e5c07b, #fff1b8, #e5c07b, #b8860b)',
        'dark-radial': 'radial-gradient(ellipse at top, #1a1a1f 0%, #0a0a0a 70%)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(212, 175, 55, 0.25)',
        'gold-glow-lg': '0 0 35px -5px rgba(212, 175, 55, 0.45)',
        'dark-card': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 4s linear infinite',
      },
      keyframes: {
        shine: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' }
        }
      }
    },
  },
  plugins: [],
}
