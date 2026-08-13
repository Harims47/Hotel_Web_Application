/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#dc2626',
          light: '#ef4444',
          dark: '#b91c1c',
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        secondary: {
          DEFAULT: '#FF9F43',
          light: '#ffb269',
          dark: '#e68427',
        },
        success: {
          DEFAULT: '#22C55E',
          light: '#4ade80',
          dark: '#16a34a',
        },
        danger: {
          DEFAULT: '#EF4444',
          light: '#f87171',
          dark: '#dc2626',
        },
        brandBg: {
          DEFAULT: '#FFF8F2',
          alt: '#fdf3e9',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#FAF5F0',
        },
        textColor: {
          DEFAULT: '#1F2937',
          muted: '#6B7280',
          light: '#9CA3AF',
        },
        darkBorder: '#e2e8f0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(220, 38, 38, 0.05), 0 2px 12px -1px rgba(0, 0, 0, 0.03)',
        'premium-hover': '0 10px 30px -4px rgba(220, 38, 38, 0.12), 0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.03)',
        'glow': '0 0 15px 2px rgba(220, 38, 38, 0.15)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
