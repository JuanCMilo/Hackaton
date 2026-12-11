/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F8',
        outside: '#EFE8E9',
        blush: {
          100: '#FCEEEE',
          200: '#F2E2E4',
          300: '#F3B3C3',
        },
        wine: {
          DEFAULT: '#824756',
          deep: '#3B282C',
          soft: '#FBF1F2',
        },
        mint: {
          DEFAULT: '#CDECE0',
          soft: '#EAF5F0',
          dark: '#276B53',
        },
        whatsapp: '#1AC861',
        ink: '#3B282C',
        muted: '#8A7377',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, index) => [String(index), String(index / 100)]),
      ),
      boxShadow: {
        app: '0 24px 80px -24px rgba(59, 40, 44, 0.28)',
        card: '0 1px 2px rgba(59, 40, 44, 0.04), 0 10px 28px -18px rgba(130, 71, 86, 0.22)',
        float: '0 -4px 30px -8px rgba(59, 40, 44, 0.14)',
        cta: '0 8px 20px -8px rgba(130, 71, 86, 0.55)',
        whatsapp: '0 10px 24px -10px rgba(26, 200, 97, 0.65)',
      },
      borderRadius: {
        '4xl': '1.75rem',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pop: {
          '0%': { transform: 'scale(0.92)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        toast: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        rise: 'rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        fade: 'fade 0.35s ease both',
        pop: 'pop 0.25s cubic-bezier(0.22, 1, 0.36, 1) both',
        toast: 'toast 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
