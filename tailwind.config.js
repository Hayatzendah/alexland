/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#224434',
          dark: '#11221A',
        },
        accent: {
          DEFAULT: '#D67030',
          deep: '#BA5A28',
        },
        neutral: {
          ivory: '#FEFDFC',
          sand: '#F3ECDC',
          sage: '#5E7267',
          border: '#CBD2CE',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      screens: {
        'desktop-animation': '1024px',
      },
    },
  },
  plugins: [],
}
