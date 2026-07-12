/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0b',
          900: '#101012',
          800: '#16161a',
          700: '#1f1f24',
          600: '#2a2a31',
        },
        bone: {
          50: '#f5f4ef',
          100: '#e9e7df',
        },
        accent: {
          DEFAULT: '#c8ff00',
          dim: '#9bc700',
        },
      },
      fontFamily: {
        sans: ['Cabinet Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        display: ['PP Editorial New', 'Cabinet Grotesk', 'serif'],
      },
      maxWidth: {
        content: '1700px',
      },
    },
  },
  plugins: [],
}
