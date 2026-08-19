import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        border: 'hsl(var(--border))',
        accent: 'hsl(var(--accent))',
        'accent-foreground': 'hsl(var(--accent-foreground))',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,211,238,0.10), 0 20px 80px rgba(56,189,248,0.18), 0 18px 40px rgba(168,85,247,0.14)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(56,189,248,0.24), transparent 35%), radial-gradient(circle at right, rgba(168,85,247,0.16), transparent 25%), radial-gradient(circle at left, rgba(16,185,129,0.12), transparent 25%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeUp: 'fadeUp 0.8s ease both',
        pulseSoft: 'pulseSoft 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
