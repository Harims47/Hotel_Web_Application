/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FC8019',
          light: '#ff9742',
          dark: '#e06b0d',
          50: '#fff5ec',
          100: '#ffe6d3',
          200: '#ffd0aa',
          300: '#ffb076',
          400: '#ff8a3c',
          500: '#FC8019',
          600: '#e76707',
          700: '#bf4f05',
          800: '#983e0a',
          900: '#7a340b',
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
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(252, 128, 25, 0.05), 0 2px 12px -1px rgba(0, 0, 0, 0.03)',
        'premium-hover': '0 10px 30px -4px rgba(252, 128, 25, 0.12), 0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px 0 rgba(252, 128, 25, 0.03)',
        'glow': '0 0 15px 2px rgba(252, 128, 25, 0.2)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
