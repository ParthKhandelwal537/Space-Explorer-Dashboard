/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        cosmos: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a5bafc',
          400: '#8193f8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        nebula: {
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
        },
        stardust: {
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
        surface: {
          light: '#f8fafc',
          DEFAULT: '#0f0f1a',
          card: 'rgba(15, 15, 30, 0.6)',
          'card-light': 'rgba(255, 255, 255, 0.8)',
        },
      },
      backgroundImage: {
        'star-gradient': 'radial-gradient(ellipse at top, #1e1b4b 0%, #0f0f1a 60%, #000005 100%)',
        'star-gradient-light': 'radial-gradient(ellipse at top, #e0e7ff 0%, #f1f5f9 60%, #f8fafc 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(217,70,239,0.08) 100%)',
        'glow-gradient': 'radial-gradient(circle at center, rgba(99,102,241,0.3) 0%, transparent 70%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'drop-glow': 'dropGlow 1.5s ease-in-out infinite',
        'shake': 'shake 0.3s ease-in-out',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        dropGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(99,102,241,0.4)' },
          '50%': { boxShadow: '0 0 30px rgba(99,102,241,0.8), 0 0 60px rgba(99,102,241,0.3)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
      },
      boxShadow: {
        'cosmos': '0 0 40px rgba(99,102,241,0.3), 0 0 80px rgba(99,102,241,0.1)',
        'nebula': '0 0 40px rgba(217,70,239,0.25)',
        'card': '0 8px 32px rgba(0,0,5,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
        'card-light': '0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
}
