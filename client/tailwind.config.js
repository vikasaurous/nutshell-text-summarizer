/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        sans:    ['Archivo', 'sans-serif'],
        mono:    ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        cream:      '#F7F4EF',
        ink:        '#0A0A0A',
        acid:       '#DFFF00',
        punch:      '#FF2E2E',
        cobalt:     '#0047FF',
        bubblegum:  '#FF70C1',
        chalk:      '#FFFFFF',
        fog:        '#E8E5DF',
        dusk:       '#1A1A1A',
        'dusk-card':'#242424',
      },
      boxShadow: {
        neo:         '5px 5px 0px #0A0A0A',
        'neo-sm':    '3px 3px 0px #0A0A0A',
        'neo-lg':    '7px 7px 0px #0A0A0A',
        'neo-d':     '5px 5px 0px #F7F4EF',
        'neo-d-sm':  '3px 3px 0px #F7F4EF',
        'neo-punch': '5px 5px 0px #FF2E2E',
        'neo-cobalt':'5px 5px 0px #0047FF',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
}
