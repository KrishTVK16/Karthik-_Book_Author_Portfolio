/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        beige: '#E8E0D5',
        'dark-green': '#2D5016',
        charcoal: '#1A1A1A',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'heading': ['Merriweather', 'serif'],
        'body': ['Lora', 'serif'],
      },
    },
  },
  plugins: [],
}

