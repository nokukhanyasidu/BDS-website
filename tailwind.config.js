/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#020B18',
        'navy-soft': '#071A35',
        electric: '#1268E8',
        highlight: '#2D8CFF',
      },
      borderRadius: {
        card: '1rem',
        featured: '1.5rem',
        utility: '0.75rem',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(3.25rem, 7vw, 5.5rem)', { lineHeight: '1.08', letterSpacing: '-0.045em', fontWeight: '700' }],
        section: ['clamp(2rem, 4.5vw, 3.5rem)', { lineHeight: '1.2', letterSpacing: '-0.025em', fontWeight: '700' }],
        body: ['1rem', { lineHeight: '1.7', fontWeight: '400' }],
        navigation: ['0.9375rem', { lineHeight: '1.5', fontWeight: '400' }],
        button: ['0.875rem', { lineHeight: '1.5', fontWeight: '600' }],
        card: ['1.125rem', { lineHeight: '1.35', letterSpacing: '-0.015em', fontWeight: '700' }],
      },
    },
  },
  plugins: [],
}
