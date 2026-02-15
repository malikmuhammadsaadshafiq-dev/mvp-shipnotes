import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0a0f0d',
          raised: '#111815',
          overlay: '#1a211e',
          hover: '#1f2824',
          active: '#26302b',
        },
        text: {
          primary: '#f0f5f3',
          secondary: '#8a9a94',
          tertiary: '#5a6b64',
        },
        border: {
          DEFAULT: '#1f2d28',
          strong: '#2d3d38',
        },
        accent: {
          DEFAULT: '#34d399',
          hover: '#10b981',
        },
        error: '#e5484d',
        warning: '#f0a000',
        success: '#30a46c',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'slide-up': 'slideUp 150ms ease-out',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(4px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
export default config