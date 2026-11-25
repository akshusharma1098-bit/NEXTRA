// Tailwind CSS configuration for NEXTRA prototype
import type { Config } from 'tailwindcss'

export default <Config>{
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        coolGray: '#f5f5f5',
        cyan: '#00ffff',
        emerald: '#50c878',
        grey: '#6b7280',
      },
    },
  },
  plugins: [],
}
