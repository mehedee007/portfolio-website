/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        jetbrains: ['JetBrains Mono', 'monospace'],
        sans: ['Source Sans 3', 'sans-serif'],
      },
      colors: {
        primary: {
          bg: '#0a0e1a',
          secondary: '#111827',
          card: '#1a1f35',
        },
        text: {
          primary: '#e8edf4',
          secondary: '#9ca3af',
        },
        accent: {
          primary: '#3b82f6',
          secondary: '#60a5fa',
          gold: '#fbbf24',
        },
        border: '#2d3748',
      },
    },
  },
  plugins: [],
}
