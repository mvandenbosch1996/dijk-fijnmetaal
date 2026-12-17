/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1d5a8c', deep: '#154670', press: '#0e3050', soft: '#4a8bbf', subdued: '#b9cfe3' },
        brand: { 900: '#151b24' },
        navy: { DEFAULT: '#0a2540', deep: '#061a30', line: '#2f6ea5' },
        ink: { DEFAULT: '#0f172a', secondary: '#334155', mute: '#586779', mute2: '#5b6b7e' },
        canvas: { DEFAULT: '#ffffff', soft: '#f4f6f8', silver: '#e6eaef', mist: '#eef1f5', steel: '#dde3ea' },
        hairline: { DEFAULT: '#d9dfe6', input: '#98a8ba' },
        danger: '#b42318',
        steel: {
          50: '#f4f6f9',
          100: '#e8ecf1',
          200: '#d3d9e2',
          300: '#b4bdca',
          400: '#8d98a8',
          500: '#6b7788',
          800: '#1a2331',
          900: '#10161f',
        },
      },
      fontFamily: {
        sans: ['Inter', "'SF Pro Display'", 'system-ui', '-apple-system', 'sans-serif'],
        mono: ["'IBM Plex Mono'", 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-xxl': ['3.5rem', { lineHeight: '1.03', letterSpacing: '-1.4px' }],
        'display-xl': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.96px' }],
        'display-lg': ['2rem', { lineHeight: '1.1', letterSpacing: '-0.64px' }],
        'display-md': ['1.625rem', { lineHeight: '1.12', letterSpacing: '-0.26px' }],
        'heading-lg': ['1.375rem', { lineHeight: '1.1', letterSpacing: '-0.22px' }],
        'heading-md': ['1.25rem', { lineHeight: '1.4', letterSpacing: '-0.2px' }],
        'body-lg': ['1rem', { lineHeight: '1.7' }],
        'body-md': ['0.9375rem', { lineHeight: '1.7' }],
        caption: ['0.8125rem', { lineHeight: '1.4', letterSpacing: '-0.2px' }],
        'micro-cap': ['0.625rem', { lineHeight: '1.15', letterSpacing: '0.1px' }],
      },
      borderRadius: { xs: '2px', sm: '3px', md: '4px', lg: '6px', xl: '8px' },
      spacing: { huge: '64px' },
      boxShadow: {
        lift: '0 1px 2px rgba(15,23,42,0.08)',
        card: '0 20px 38px -14px rgba(15,23,42,0.30), 0 6px 12px -4px rgba(15,23,42,0.14)',
        float: '0 8px 20px -6px rgba(15,23,42,0.14), 0 2px 4px rgba(15,23,42,0.06)',
        deep: '0 28px 50px -22px rgba(15,23,42,0.45), 0 14px 28px -14px rgba(15,23,42,0.30)',
        glow: '0 8px 18px -8px rgba(29,90,140,0.6), 0 1px 2px rgba(15,23,42,0.2)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
