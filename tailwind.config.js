/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#F8F6F1',
        bg2: '#F2EFE8',
        surface: '#FFFFFF',
        border: '#E8E3D9',
        border2: '#D4CEC0',
        text: {
          DEFAULT: '#1A1714',
          2: '#5C5650',
          3: '#9B958C',
        },
        ink: '#2D2926',
        accent: {
          DEFAULT: '#2D6A4F',
          light: '#D8EDDF',
        },
        accent2: {
          DEFAULT: '#5C4B8A',
          light: '#EBE6F5',
        },
        warn: {
          DEFAULT: '#C45C1A',
          light: '#FAEADE',
        },
        danger: {
          DEFAULT: '#B8354B',
          light: '#FAE4E8',
        },
        gold: {
          DEFAULT: '#9A7B2E',
          light: '#F5EDD3',
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      spacing: {
        'section': '80px',
        'content': '40px',
        'element': '20px',
        'gap': '12px',
      },
      borderRadius: {
        'none': '0',
        'sm': '12px',
        DEFAULT: '20px',
        'md': '20px',
        'lg': '24px',
        'xl': '32px',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(26,23,20,0.05)',
        DEFAULT: '0 4px 20px rgba(26,23,20,0.06), 0 1px 2px rgba(26,23,20,0.04)',
        'md': '0 8px 30px rgba(26,23,20,0.08), 0 2px 4px rgba(26,23,20,0.04)',
        'lg': '0 20px 50px rgba(26,23,20,0.12), 0 4px 10px rgba(26,23,20,0.05)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '60%': { transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400% 0' },
          '100%': { backgroundPosition: '400% 0' },
        },
        scanDown: {
          '0%': { top: '0%', opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-8px)' },
          '75%': { transform: 'translateX(8px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fadeIn 0.35s ease both',
        'pop-in': 'popIn 0.45s cubic-bezier(0.22,1,0.36,1) both',
        blink: 'blink 1.8s infinite',
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        'scan-down': 'scanDown 2s ease-in-out infinite',
        spin: 'spin 0.8s linear infinite',
        shake: 'shake 0.4s ease',
      },
    },
  },
  plugins: [],
};
