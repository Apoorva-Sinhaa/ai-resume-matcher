/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        cream: {
          50: '#fdfcf8',
          100: '#faf7f0',
          200: '#f5ede0',
        },
        rose: {
          soft: '#f9d4d4',
          medium: '#f0a8a8',
          deep: '#e07878',
        },
        sage: {
          soft: '#d4e8d4',
          medium: '#a8cca8',
          deep: '#6a9e6a',
        },
        lavender: {
          soft: '#e8d4f0',
          medium: '#cca8e0',
          deep: '#9a6ab8',
        },
        peach: {
          soft: '#fde8d4',
          medium: '#f7c8a0',
          deep: '#e89060',
        },
        ink: '#2d2d2d',
        muted: '#7a7a8c',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 24px rgba(0,0,0,0.06)',
        'medium': '0 8px 40px rgba(0,0,0,0.10)',
        'glow-rose': '0 0 30px rgba(240,168,168,0.25)',
        'glow-sage': '0 0 30px rgba(168,204,168,0.25)',
        'glow-lavender': '0 0 30px rgba(204,168,224,0.25)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'shimmer': 'shimmer 1.5s infinite',
        'pulse-soft': 'pulseSoft 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
