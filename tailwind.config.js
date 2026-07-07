/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        card: '#1a1a1a',
        brand: {
          light: '#ff8a50',
          DEFAULT: '#ff5722',
          dark: '#e64a19',
        },
        textPrimary: '#ffffff',
        textSecondary: '#9a9a9a',
      },
      fontFamily: {
        sans: ['Inter', 'Satoshi', 'sans-serif'],
      },
      boxShadow: {
        'glow-subtle': '0 0 15px rgba(255, 87, 34, 0.2)',
        'glow-strong': '0 0 30px rgba(255, 87, 34, 0.5)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 255, 255, 0.05)',
      }
    },
  },
  plugins: [],
}
