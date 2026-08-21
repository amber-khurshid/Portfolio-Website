import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'Outfit', 'Inter', 'sans-serif'],
      },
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
        glow: '0 0 0 1px rgba(34,211,238,0.12), 0 20px 80px rgba(56,189,248,0.16), 0 18px 40px rgba(139,92,246,0.12)',
        'glow-sm': '0 0 20px rgba(34,211,238,0.2)',
        'glow-lg': '0 0 60px rgba(34,211,238,0.15), 0 0 120px rgba(139,92,246,0.1)',
        'card': '0 0 0 1px rgba(255,255,255,0.04), 0 20px 60px rgba(0,0,0,0.3)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(56,189,248,0.22), transparent), radial-gradient(ellipse 60% 40% at 90% 5%, rgba(139,92,246,0.16), transparent)',
        'gradient-primary': 'linear-gradient(135deg, #22d3ee 0%, #38bdf8 50%, #818cf8 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
        auroraDrift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0.7' },
          '33%': { transform: 'translate3d(15px,-10px,0) scale(1.04)', opacity: '0.9' },
          '66%': { transform: 'translate3d(-10px,8px,0) scale(0.97)', opacity: '0.75' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeUp: 'fadeUp 0.8s ease both',
        pulseSoft: 'pulseSoft 4s ease-in-out infinite',
        auroraDrift: 'auroraDrift 20s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
