import { resolve } from 'path';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary dark theme
        background: '#0a0a0a',
        surface: '#111111',
        border: '#262626',
        text: '#e5e5e5',
        'text-strong': '#ffffff',
        
        // Accent colors
        accent: '#00dc82',
        'accent-muted': '#091f16',
        'accent-ring': '#083e28',
        
        // Semantic
        success: '#00dc82',
        warning: '#fdc700',
        error: '#ff6467',
        
        // Muted
        muted: '#1a1e2f',
        'muted-foreground': '#94a3b8',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease-out forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.1' },
        },
      },
      spacing: {
        px: '4px',
        xxs: '4px',
        xs: '8px',
        sm: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px',
        section: '80px',
      },
    },
  },
  darkMode: ['media'],
  plugins: [],
};