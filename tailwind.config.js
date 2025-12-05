// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Asegúrate de que esta ruta sea correcta para todos tus archivos React (.js, .jsx, etc.)
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // 1. DEFINICIÓN DE COLORES PERSONALIZADOS
      colors: {
        'bg-primary': '#12121e',       // Fondo muy oscuro
        'bg-card': 'rgba(25, 25, 40, 0.7)', // Fondo de elementos internos semi-transparentes
        'bg-glass': 'rgba(30, 30, 50, 0.5)', // Fondo principal del cristal
        'text-primary': '#e0e0e0',    // Blanco suave
        'accent': '#a78bfa',          // Púrpura suave (Botones principales, acentos)
        'secondary': '#0ea5e9',       // Azul cielo (Títulos, enlaces)
        'delete': '#ef4444',          // Rojo (Eliminar)
      },
      
      // 2. DEFINICIÓN DE SOMBRAS (Glassmorphism Shadow)
      boxShadow: {
        // Sombra más grande y profunda para el efecto de "flotación"
        'deep': '0 12px 40px rgba(0, 0, 0, 0.5)',
      },
      
      // 3. DEFINICIÓN DE BORDES (Para el borde sutil del cristal)
      borderWidth: {
        'glass': '1px',
      },
      borderColor: {
        // Borde blanco muy transparente
        'glass': 'rgba(255, 255, 255, 0.15)',
      },
      
      // 4. ESPACIADO (Definiciones claras para un diseño espaciado)
      spacing: {
        'xs': '10px',  // Extra small
        'sm': '20px',  // Small
        'md': '35px',  // Medium (Separación entre secciones)
        'lg': '60px',  // Large (Padding principal de contenedores)
      },
      
      // 5. BLUR (Para asegurar el valor específico de Glassmorphism)
      // Usaremos la clase `backdrop-blur-[18px]` directamente en los componentes,
      // pero si quisieras una clase específica, la podrías definir aquí.
      
    },
  },
  plugins: [],
}