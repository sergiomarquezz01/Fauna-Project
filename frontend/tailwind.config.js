// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export const content = [
  "./src/**/*.{js,jsx,ts,tsx}",
];
export const theme = {
  extend: {
    // 1. DEFINICIÓN DE COLORES
    colors: {
      'bg-primary': '#12121e',
      'bg-card': 'rgba(25, 25, 40, 0.7)',
      'bg-glass': 'rgba(30, 30, 50, 0.5)', // Usaremos esto para el fondo principal del cristal
      'text-primary': '#e0e0e0',
      'accent': '#a78bfa', // Púrpura suave
      'secondary': '#0ea5e9', // Azul cielo
      'delete': '#ef4444', // Rojo
    },
    // 2. DEFINICIÓN DE SOMBRAS (Glassmorphism Shadow)
    boxShadow: {
      'deep': '0 12px 40px rgba(0, 0, 0, 0.5)',
    },
    // 3. DEFINICIÓN DE BORDES Y FILTROS (Blur)
    // Nota: El 'backdrop-blur' y 'border-opacity' se manejan con utilidades nativas,
    // pero definimos una clase para el borde del cristal.
    borderWidth: {
      'glass': '1px',
    },
    borderColor: {
      'glass': 'rgba(255, 255, 255, 0.15)',
    },
    // 4. ESPACIADO (Opcional, si quieres usar tus propios nombres,
    //    pero normalmente se usan los valores por defecto de Tailwind como p-10 o m-8)
    spacing: {
      'xs': '10px',
      'sm': '20px',
      'md': '35px',
      'lg': '60px',
    },
    // 5. ANIMACIONES/TRANSICIONES
    transitionTimingFunction: {
      'ease-in-out-cubic': 'cubic-bezier(0.65, 0.05, 0.36, 1)',
    },
  },
};
export const plugins = [];