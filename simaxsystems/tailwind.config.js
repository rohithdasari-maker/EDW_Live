/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      colors: {
        navy: '#1B2845',
        gold: '#C5A572',
        charcoal: '#3A3D42',
        cream: '#F8F6F3',
        border: 'var(--color-border)', // Silver Gray
        input: 'var(--color-input)', // Silver Gray
        ring: 'var(--color-ring)', // Warm Gold
        background: 'var(--color-background)', // white
        foreground: 'var(--color-foreground)', // Charcoal
        primary: {
          DEFAULT: 'var(--color-primary)', // Deep Navy
          foreground: 'var(--color-primary-foreground)', // white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // Warm Gold
          foreground: 'var(--color-secondary-foreground)', // Deep Navy
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // Trust Blue
          foreground: 'var(--color-accent-foreground)', // white
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // Soft Cream
          foreground: 'var(--color-muted-foreground)', // Silver Gray
        },
        card: {
          DEFAULT: 'var(--color-card)', // white
          foreground: 'var(--color-card-foreground)', // Charcoal
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // white
          foreground: 'var(--color-popover-foreground)', // Charcoal
        },
        success: {
          DEFAULT: 'var(--color-success)', // green-500
          foreground: 'var(--color-success-foreground)', // white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // amber-500
          foreground: 'var(--color-warning-foreground)', // white
        },
        error: {
          DEFAULT: 'var(--color-error)', // red-500
          foreground: 'var(--color-error-foreground)', // white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // red-500
          foreground: 'var(--color-destructive-foreground)', // white
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      fontSize: {
        'micro': ['10px', { lineHeight: '1.4', letterSpacing: '0.2em' }],
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.25rem',
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0) translateZ(0)', opacity: '0.6' },
          '50%': { transform: 'translateY(-20px) translateZ(50px)', opacity: '1' },
        },
        'draw-arc': {
          'to': { strokeDashoffset: '0' },
        },
        'travel-arc': {
          '0%': { strokeDashoffset: '100' },
          '70%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '0' },
        },
        'spin-slow': {
          'from': { transform: 'rotateY(0deg)' },
          'to': { transform: 'rotateY(360deg)' },
        },
        /** 2D spin for flat SVG “globe” — fixed center, no 3D wobble */
        'globe-in-place': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(-360deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        'fade-in-up': {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'draw-arc': 'draw-arc 2s ease-out forwards',
        'travel-arc': 'travel-arc 2.5s ease-in-out infinite',
        'spin-slow': 'spin-slow 60s linear infinite',
        'globe-in-place': 'globe-in-place 55s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}