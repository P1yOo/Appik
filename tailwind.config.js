/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#18181B',
        'ink-hover': '#27272A',
        mute: '#71717A',
        canvas: '#F5F5F7',
        muted: '#EBEBED',
        line: '#E4E4E7',
        danger: '#BA1A1A',
        'danger-bg': '#FFDAD6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { card: '1rem', field: '0.75rem' },
      boxShadow: { float: '0 4px 16px rgba(24,24,27,0.06)' },
      letterSpacing: { tightest: '-0.03em' },
    },
  },
  plugins: [],
}
