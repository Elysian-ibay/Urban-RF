/** @type {import('tailwindcss').Config} */
// Warna dipetakan ke CSS variables (didefinisikan di src/index.css per [data-theme]).
// Format `rgb(var(--x) / <alpha-value>)` agar utility opacity Tailwind tetap bekerja.
const withOpacity = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: withOpacity('--c-brand'),
          soft: withOpacity('--c-brand-soft'),
          contrast: withOpacity('--c-brand-contrast'),
        },
        bg: withOpacity('--c-bg'),
        surface: withOpacity('--c-surface'),
        card: withOpacity('--c-card'),
        elevate: withOpacity('--c-elevate'),
        border: withOpacity('--c-border'),
        content: withOpacity('--c-text'),
        muted: withOpacity('--c-muted'),
        success: withOpacity('--c-success'),
        warning: withOpacity('--c-warning'),
        danger: withOpacity('--c-danger'),
        info: withOpacity('--c-info'),
        neon: {
          cyan: withOpacity('--c-neon-cyan'),
          pink: withOpacity('--c-neon-pink'),
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 3px rgb(0 0 0 / 0.06), 0 6px 24px -8px rgb(0 0 0 / 0.12)',
        card: '0 1px 2px rgb(0 0 0 / 0.04), 0 8px 30px -12px rgb(0 0 0 / 0.15)',
        glow: '0 0 20px rgb(var(--c-neon-cyan) / 0.45), 0 0 40px rgb(var(--c-neon-pink) / 0.25)',
      },
      borderRadius: {
        xl: '0.9rem',
        '2xl': '1.25rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'gradient-move': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 12px rgb(var(--c-neon-cyan) / 0.35)' },
          '50%': { boxShadow: '0 0 28px rgb(var(--c-neon-pink) / 0.55)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease both',
        'slide-in': 'slide-in 0.35s ease both',
        shimmer: 'shimmer 1.5s infinite',
        'gradient-move': 'gradient-move 8s ease infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
