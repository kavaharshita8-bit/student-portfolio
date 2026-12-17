/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: 'var(--bg-primary)',
          surface: 'var(--bg-surface)',
          glass: 'var(--bg-glass)',
          border: 'var(--border-glass)',
          text: 'var(--text-primary)',
          muted: 'var(--text-secondary)',
        },
        accent: {
          violet: '#7c3aed',
          magenta: '#db2777',
          gold: '#d97706',
          cyan: '#0284c7',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
        mono: ['"Fira Code"', 'monospace'],
      },
      backgroundImage: {
        'studio-gradient': 'linear-gradient(135deg, #7c3aed 0%, #db2777 52%, #f59e0b 100%)',
        'glass-sheen': 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.2) 100%)',
      },
      boxShadow: {
        'neon-violet': '0 10px 28px rgba(124, 58, 237, 0.22)',
        'neon-magenta': '0 10px 30px rgba(219, 39, 119, 0.2)',
        'neon-gold': '0 10px 24px rgba(217, 119, 6, 0.18)',
        'glass-card': '0 18px 42px rgba(76, 46, 156, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.75', transform: 'scale(1.05)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
