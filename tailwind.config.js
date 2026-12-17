/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nfgreen: {
          DEFAULT: '#0e9f4f',
          dark: '#0b7a3c',
          light: '#e7f8ee',
        },
        nfyellow: {
          DEFAULT: '#ffc200',
          dark: '#d99e00',
          light: '#fff7dd',
        },
        nfred: {
          DEFAULT: '#e02020',
          dark: '#b31414',
          light: '#fdecec',
        },
        nfblue: {
          DEFAULT: '#1668dc',
          dark: '#0f4fa8',
          light: '#e8f1fd',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
