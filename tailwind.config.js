/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#5B4FCF',
          foreground: '#ffffff',
          hover: '#4A42B0',
          light: '#EEECF8',
        },
        secondary: {
          DEFAULT: '#7B6FD6',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#0B9B8F',
          foreground: '#ffffff',
          light: '#E6F7F5',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        dark: '#18181B',
        light: '#FAFAFA',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(91, 79, 207, 0.35)',
        'glow-purple': '0 0 40px -10px rgba(91, 79, 207, 0.25)',
        card: '0 1px 2px rgba(24, 24, 27, 0.04), 0 4px 16px rgba(24, 24, 27, 0.06)',
        'card-hover': '0 4px 24px rgba(91, 79, 207, 0.12)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #5B4FCF 0%, #7B6FD6 100%)',
        'gradient-subtle': 'linear-gradient(180deg, rgba(91, 79, 207, 0.07) 0%, rgba(91, 79, 207, 0.02) 100%)',
        'gradient-hero': 'linear-gradient(180deg, #FAFAFA 0%, #F5F4FC 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
