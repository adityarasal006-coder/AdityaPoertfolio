/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: { DEFAULT: 'var(--primary)', foreground: 'var(--primary-foreground)' },
        secondary: { DEFAULT: 'var(--secondary)', foreground: 'var(--secondary-foreground)' },
        accent: { DEFAULT: 'var(--accent)', foreground: 'var(--accent-foreground)' },
        muted: { DEFAULT: 'var(--muted)', foreground: 'var(--muted-foreground)' },
        card: { DEFAULT: 'var(--card)', foreground: 'var(--card-foreground)' },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        crimson: '#8b0000',
        gold: '#f0c040',
        cyan: '#00e5ff',
        emerald: '#00ff88',
        abyss: '#0a0a0f',
        surface: '#12121f',
      },
      fontFamily: {
        sans: ['var(--font-crimson)', 'Crimson Text', 'Georgia', 'serif'],
        cinzel: ['var(--font-cinzel)', 'Cinzel Decorative', 'serif'],
        mono: ['var(--font-mono)', 'Share Tech Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'calc(var(--radius) - 2px)',
        lg: 'calc(var(--radius) + 4px)',
        xl: 'calc(var(--radius) + 8px)',
      },
      animation: {
        'float-orb': 'float-orb 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'rune-rotate': 'rune-rotate 20s linear infinite',
        'shimmer': 'shimmer-anim 1.5s infinite',
        'marquee': 'marquee-scroll 25s linear infinite',
        'crest-spin': 'crest-spin 1s linear infinite',
      },
      keyframes: {
        'float-orb': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(120deg)' },
          '66%': { transform: 'translateY(10px) rotate(240deg)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};