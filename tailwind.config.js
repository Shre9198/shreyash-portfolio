/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Unique palette: Sunset Coral + Amber Gold + Mint Teal on deep charcoal
        ink: {
          900: '#0b0a08',
          800: '#15130f',
          700: '#1f1c17',
          600: '#2a261f',
        },
        coral: {
          400: '#ff8a65',
          500: '#ff6b4a',
          600: '#ef4e2a',
        },
        amber: {
          300: '#ffd58a',
          400: '#ffc266',
          500: '#f5a524',
        },
        mint: {
          300: '#7ef0c6',
          400: '#3ddca0',
          500: '#1fb985',
        },
        cream: '#f7ead0',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        glow: 'glow 3s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%,100%': { boxShadow: '0 0 24px rgba(255,107,74,.45)' },
          '50%': { boxShadow: '0 0 60px rgba(245,165,36,.7)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
