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
        indigo: {
          deep: '#1a1f3a',
          royal: '#2d3561',
          soft: '#4a5d8a',
        },
        emerald: {
          deep: '#0d4f3c',
          rich: '#1a6b52',
          soft: '#2d8a6b',
        },
        maroon: {
          deep: '#5c1a1a',
          rich: '#7a2a2a',
          soft: '#9a4a4a',
        },
        sandalwood: {
          dark: '#c9a982',
          base: '#d4b896',
          light: '#e5d4b8',
          pale: '#f5ead8',
        },
        ivory: {
          cream: '#faf8f3',
          soft: '#f5f1e8',
          warm: '#ede8dc',
        },
        gold: {
          antique: '#b8860b',
          muted: '#c9a961',
          soft: '#d4b896',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 1.5s ease-in-out',
        'fade-in-slow': 'fadeIn 2.5s ease-in-out',
        'slide-up': 'slideUp 1s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

