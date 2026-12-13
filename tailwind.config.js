/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0C',
        surface: '#111317',
        elevated: '#16191F',
        lime: {
          DEFAULT: '#D7F23A',
          hover: '#E2FA52',
          muted: 'rgba(215, 242, 58, 0.12)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
