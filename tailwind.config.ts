import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#4CAF82',
          light: '#E8F5EE',
          dark: '#3a9669',
        },
        coral: '#FF7B6B',
        purple: {
          soft: '#7C5CBF',
          light: '#EDE8F8',
        },
        cream: '#FFFDF7',
        ink: '#6B4F3A',
        muted: '#9E8A7A',
        bg: '#FBF8F4',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
        lora: ['Lora', 'serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        full: '999px',
      },
      boxShadow: {
        warm: '0 8px 32px rgba(107, 79, 58, 0.08)',
        'warm-lg': '0 16px 48px rgba(107, 79, 58, 0.12)',
        'sage': '0 4px 20px rgba(76, 175, 130, 0.25)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'sway': 'sway 4s ease-in-out infinite',
        'blob': 'blob 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.03)', opacity: '0.9' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-15px, 10px) scale(0.97)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
