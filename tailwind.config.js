/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#020617',
          900: '#0F172A',
          850: '#151F38',
          800: '#1E293B',
          750: '#273549',
        },
        brand: {
          mint: '#10B981',
          lime: '#22C55E',
          cyan: '#06B6D4',
          emerald: '#059669',
          dark: '#020617',
        },
      },
      fontFamily: {
        kanit: ['var(--font-kanit)', 'sans-serif'],
        prompt: ['var(--font-prompt)', 'sans-serif'],
      },
      boxShadow: {
        'neon-mint': '0 0 25px rgba(16, 185, 129, 0.25)',
        'neon-cyan': '0 0 25px rgba(6, 182, 212, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse at 50% -20%, rgba(16, 185, 129, 0.15), rgba(6, 182, 212, 0.08) 40%, rgba(2, 6, 23, 1) 80%)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', filter: 'blur(25px)' },
          '50%': { opacity: '0.9', filter: 'blur(35px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};
