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
        'grey-teal': '#E2ECEB',
        'deep-spruce': '#0A4D4A',
        'coral-energy': '#FF6F61',
        'ice-blue': '#00E5FF',
        'dark-bg': '#0F172A',
        'dark-container': '#1E293B',
        'dark-card': '#334155',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'layered': '0 25px 50px -12px rgba(10, 77, 74, 0.15)',
        'layered-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        'coral-glow': '0 10px 25px -5px rgba(255, 111, 97, 0.4)',
        'ice-glow': '0 10px 25px -5px rgba(0, 229, 255, 0.4)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        }
      }
    },
  },
  plugins: [],
}

