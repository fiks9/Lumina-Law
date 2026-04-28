/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f7f9fb',
        surface: '#f7f9fb',
        'surface-lowest': '#ffffff',
        'surface-low': '#f2f4f6',
        'surface-container': '#eceef0',
        'surface-high': '#e6e8ea',
        'surface-highest': '#e0e3e5',
        primary: '#030813',
        'primary-container': '#1a202c',
        'on-primary-container': '#828796',
        secondary: '#904d00',
        amber: '#fe932c',
        'amber-soft': '#ffdcc3',
        tertiary: '#000916',
        'tertiary-container': '#122131',
        'on-surface': '#191c1e',
        'on-surface-variant': '#45474c',
        outline: '#76777c',
        'outline-variant': '#c6c6cc',
        tint: '#585e6c',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 20px 40px rgba(26, 32, 44, 0.05)',
        button: '0 14px 30px rgba(3, 8, 19, 0.16)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseRing: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.18', transform: 'scale(1.08)' },
        },
      },
      animation: {
        rise: 'rise 700ms ease-out both',
        'pulse-ring': 'pulseRing 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
