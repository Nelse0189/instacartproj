/** @type {import('tailwindcss').Config} */
const nativewind = require('nativewind/preset');

module.exports = {
  presets: [nativewind],
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0b0b0f',
          foreground: '#e5e7eb',
        },
        card: {
          DEFAULT: '#111318',
          foreground: '#e5e7eb',
        },
        muted: {
          DEFAULT: '#1a1d25',
          foreground: '#9ca3af',
        },
        primary: {
          DEFAULT: '#7c3aed',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#111827',
          foreground: '#e5e7eb',
        },
        border: '#232634',
        input: '#1f2430',
      },
      borderRadius: {
        lg: '12px',
        md: '10px',
        sm: '8px',
      },
    },
  },
  plugins: [],
}

