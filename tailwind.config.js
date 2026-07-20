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
        bg: {
          light: '#ffffff',
          dark: '#000000',
          cardDark: '#080808',
          cardDarker: '#0d0d0d',
        },
        text: {
          light: '#000000',
          dark: '#ffffff',
          mutedDark: '#7e7e82',
        },
        border: {
          light: '#e5e5e5',
          dark: '#161616',
          darkHighlight: '#2c2c2e',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Syne"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
        orbitron: ['"Orbitron"', 'sans-serif'],
        podium: ['"FSP DEMO - PODIUM Sharp 4.11"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
