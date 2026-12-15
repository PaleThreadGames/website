/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        surface: {
          DEFAULT: 'hsl(var(--surface))',
          raised: 'hsl(var(--surface-raised))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        hazard: {
          DEFAULT: 'hsl(var(--hazard))',
          foreground: 'hsl(var(--hazard-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'ken-burns': {
          '0%': { transform: 'scale(1.0) translate3d(0, 0, 0)' },
          '50%': { transform: 'scale(1.06) translate3d(-1%, -0.5%, 0)' },
          '100%': { transform: 'scale(1.0) translate3d(0, 0, 0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.65', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        'orbit-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'nuclear-jitter': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '15%': { transform: 'translate3d(-5px, 2px, 0)' },
          '30%': { transform: 'translate3d(5px, -3px, 0)' },
          '45%': { transform: 'translate3d(-4px, -2px, 0)' },
          '60%': { transform: 'translate3d(4px, 3px, 0)' },
          '75%': { transform: 'translate3d(-2px, 1px, 0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'ken-burns': 'ken-burns 28s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'orbit-spin': 'orbit-spin 8s linear infinite',
        'nuclear-jitter': 'nuclear-jitter 0.35s ease-in-out',
        'float-slow': 'float-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
