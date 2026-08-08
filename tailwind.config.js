/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#022c22', // Deep Forest Background
          panel: '#064e3b', // Emerald Glass Panel
          mint: '#34d399', // Neon Mint
          emerald: '#10b981', // Emerald Accent
          purple: '#a855f7',
          magenta: '#ec4899',
          gold: '#eab308',
          darkBorder: 'rgba(52, 211, 153, 0.2)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'glow-mint': '0 0 25px rgba(52, 211, 153, 0.4), 0 0 50px rgba(52, 211, 153, 0.1)',
        'glow-emerald': '0 0 25px rgba(16, 185, 129, 0.4), 0 0 50px rgba(16, 185, 129, 0.1)',
        'glow-purple': '0 0 25px rgba(168, 85, 247, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'spin-reverse': 'spin-reverse 8s linear infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(52, 211, 153, 0.6))' },
          '50%': { opacity: '0.95', filter: 'drop-shadow(0 0 30px rgba(16, 185, 129, 0.8))' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
