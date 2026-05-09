import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        atlas: {
          bg:           '#09090b',
          elevated:     '#111116',
          card:         '#131318',
          accent:       '#2B6FEB',
          'accent-dim': '#1a4db5',
          muted:        '#8b8b9a',
          dim:          '#5a5a6b',
          ghost:        '#3d3d50',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-instrument)', 'serif'],
      },
      borderColor: {
        DEFAULT: 'rgba(255,255,255,0.07)',
      },
    },
  },
  plugins: [],
}
export default config
