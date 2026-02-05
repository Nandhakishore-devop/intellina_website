/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#d41111", // Keeping original primary
        "primary-dark": "#3d0000",
        "primary-light": "#ff1a1a",
        "background-dark": "#020000",
        "card-dark": "#2a1515",
        "glass": "rgba(30, 0, 0, 0.7)",
      },
      boxShadow: {
        neon: "0 0 10px rgba(212,17,17,0.5), 0 0 20px rgba(212,17,17,0.3)",
      },
      fontFamily: {
        "display": ["Cinzel", "serif"],
        "body": ["Space Grotesk", "sans-serif"]
      },
      backgroundImage: {
        'flesh-gradient': 'radial-gradient(circle at 50% 30%, #4a0000 0%, #2b0000 40%, #000000 100%)',
        'torn-edge': "url('data:image/svg+xml;utf8,<svg width=\"20\" height=\"10\" viewBox=\"0 0 20 10\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 10 L10 0 L20 10 Z\" fill=\"%231a0505\"/></svg>')",
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pendulum': 'swing 3s ease-in-out infinite',
        'flicker': 'flicker 4s infinite',
        'spin-slow': 'spin 60s linear infinite',
        'spin-reverse': 'spin 40s linear infinite reverse',
        'float': 'float 6s ease-in-out infinite',
        'spores': 'float 10s ease-in-out infinite',
        'glitch': 'glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite',
        'slide-in-left': 'slide-in-left 1s ease-out both',
        'slide-in-right': 'slide-in-right 1s ease-out both',
        'text-distort': 'text-distort 1.5s ease-out both',
        'icon-breathe': 'icon-breathe 3s ease-in-out infinite',
        'drift': 'drift 20s linear infinite alternate',
        'shadow-breathe': 'shadow-breathe 8s ease-in-out infinite',
        'vignette-breathe': 'vignette-breathe 10s ease-in-out infinite',
      },
      keyframes: {
        swing: {
          '0%, 100%': { transform: 'rotate(5deg)' },
          '50%': { transform: 'rotate(-5deg)' },
        },
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: '1' },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: '0.5' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(-15px) translateX(10px)' },
          '50%': { transform: 'translateY(-5px) translateX(-5px)' },
          '75%': { transform: 'translateY(10px) translateX(5px)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' }
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-100%) skewX(-20deg) scale(0.9)', filter: 'blur(10px) brightness(0)' },
          '70%': { opacity: '0.8', transform: 'translateX(5%) skewX(5deg)', filter: 'blur(2px) brightness(0.8)' },
          '100%': { opacity: '1', transform: 'translateX(0) skewX(0) scale(1)', filter: 'blur(0) brightness(1)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(100%) skewX(20deg) scale(0.9)', filter: 'blur(10px) brightness(0)' },
          '70%': { opacity: '0.8', transform: 'translateX(-5%) skewX(-5deg)', filter: 'blur(2px) brightness(0.8)' },
          '100%': { opacity: '1', transform: 'translateX(0) skewX(0) scale(1)', filter: 'blur(0) brightness(1)' },
        },
        'text-distort': {
          '0%': { opacity: '0', transform: 'scale(1.2) skewX(30deg)', filter: 'blur(8px)', 'letter-spacing': '0.5em', 'color': '#ff0000' },
          '40%': { opacity: '0.6', transform: 'scale(0.9) skewX(-10deg)', filter: 'blur(2px)', 'color': '#660000' },
          '100%': { opacity: '1', transform: 'scale(1) skewX(0)', filter: 'blur(0)', 'letter-spacing': 'normal' },
        },
        'icon-breathe': {
          '0%, 100%': { filter: 'drop-shadow(0 0 5px rgba(220, 38, 38, 0.4))', opacity: '0.8', transform: 'scale(1)' },
          '50%': { filter: 'drop-shadow(0 0 20px rgba(255, 0, 0, 0.9))', opacity: '1', transform: 'scale(1.15) rotate(3deg)' },
        },
        'drift': {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '100% 100%' }
        },
        'shadow-breathe': {
          '0%, 100%': { boxShadow: 'inset 0 0 100px 20px rgba(0,0,0,0.5)' },
          '50%': { boxShadow: 'inset 0 0 180px 80px rgba(0,0,0,0.9)' },
        },
        'vignette-breathe': {
          '0%, 100%': {
            background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.4) 80%, rgba(0,0,0,0.9) 100%)',
            opacity: '0.7'
          },
          '50%': {
            background: 'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.6) 70%, #000 100%)',
            opacity: '1'
          },
        }
      }
    },
  },
  plugins: [],
};
