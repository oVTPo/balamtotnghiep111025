/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        main: '#F48DB9',
        blue: '#2659C4',
        yellow: '#FFD940',
        cream: '#FFF6EC',
      },
      animation: {
        'spin-slow': 'spin 10s linear infinite', // quay 10s một vòng
      },
    },
    fontFamily: {
      dvnbony: ['UTM-Cookies', 'sans-serif'],
    },
  },
  plugins: [],
}
