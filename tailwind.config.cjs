/** Design tokens live in src/index.css (CSS variables); Tailwind exposes them as utility colours. */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',     // page background
        surface: 'rgb(var(--surface) / <alpha-value>)', // cards
        ink: 'rgb(var(--ink) / <alpha-value>)',         // headings
        body: 'rgb(var(--body) / <alpha-value>)',       // paragraph text
        muted: 'rgb(var(--muted) / <alpha-value>)',     // secondary text
        line: 'rgb(var(--line) / <alpha-value>)',       // borders
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          strong: 'rgb(var(--accent-strong) / <alpha-value>)',
          soft: 'rgb(var(--accent-soft) / <alpha-value>)'
        },
        night: 'rgb(var(--night) / <alpha-value>)'      // dark footer
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 23, 31, 0.04), 0 8px 24px -12px rgba(20, 23, 31, 0.10)',
        lift: '0 2px 4px rgba(20, 23, 31, 0.05), 0 22px 44px -18px rgba(20, 23, 31, 0.22)'
      },
      maxWidth: {
        content: '72rem'
      }
    }
  },
  plugins: []
}
