/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 8px 30px rgba(2, 6, 23, 0.08)',
      },
      borderRadius: {
        xl2: '14px',
      },
      colors: {
        brand: {
          500: '#635BFF',
          600: '#4F46E5',
        },
      },
    },
  },
  plugins: [],
};
