/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'system-ui',
          'Segoe UI',
          'Roboto',
          '"Helvetica Neue"',
          'sans-serif',
        ],
      },
      colors: {
        accent: '#007AFF', // Apple blue
        'surface': {
          DEFAULT: '#f5f5f7',
          elevated: '#ffffff',
        },
        'surface-dark': {
          DEFAULT: '#1c1c1e',
          elevated: '#2c2c2e',
          tertiary: '#3a3a3c',
        },
      },
      fontSize: {
        'title': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'headline': ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'body': ['0.9375rem', { lineHeight: '1.47' }],
        'callout': ['0.875rem', { lineHeight: '1.43' }],
        'subhead': ['0.8125rem', { lineHeight: '1.38' }],
      },
      boxShadow: {
        'apple': '0 1px 3px rgba(0,0,0,0.04)',
        'apple-lg': '0 4px 24px rgba(0,0,0,0.06)',
        'apple-dark': '0 1px 3px rgba(0,0,0,0.2)',
      },
    },
  },
  plugins: [],
}
