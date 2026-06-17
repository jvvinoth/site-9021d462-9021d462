/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2C2416',
        secondary: '#6B5D4F',
        accent: '#B8956A',
        'accent-hover': '#A07D54',
        background: '#FAF8F5',
        surface: '#F0EDE7',
        text: '#2C2416',
        muted: '#8B7F73',
        border: '#E5E1DB',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'hero': '0 20px 60px rgba(44, 36, 22, 0.12)',
        'card': '0 12px 40px rgba(44, 36, 22, 0.15)',
      },
      transitionDuration: {
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
