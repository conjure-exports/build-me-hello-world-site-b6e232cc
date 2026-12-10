/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e6ede6',
          200: '#cddccd',
          300: '#a8c1a9',
          400: '#7fa282',
          500: '#5d8562',
          600: '#476b4c',
          700: '#3b563e',
          800: '#314634',
          900: '#29392b'
        },
        sand: {
          50: '#fbf8f3',
          100: '#f5efe4',
          200: '#eadfcb',
          300: '#dcc9a8'
        },
        clay: {
          400: '#d89a7a',
          500: '#c77f5c',
          600: '#b06846'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif']
      }
    }
  },
  plugins: []
};
