/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 20% 98%)',
        accent: 'hsl(140 60% 45%)',
        border: 'hsl(220 10% 85%)',
        primary: 'hsl(210 70% 50%)',
        surface: 'hsl(220 20% 100%)',
        textPrimary: 'hsl(220 20% 20%)',
        textSecondary: 'hsl(220 10% 40%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      },
      boxShadow: {
        'card': '0 6px 20px hsla(200, 10%, 50%, 0.10)',
        'modal': '0 12px 40px hsla(200, 10%, 50%, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 300ms cubic-bezier(0.2, 0.0, 0.15, 1.0)',
        'slide-up': 'slideUp 300ms cubic-bezier(0.2, 0.0, 0.15, 1.0)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}