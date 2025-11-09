// tailwind.config.js
module.exports = {
  // CRUCIAL: Enables Dark Mode via the 'dark' CSS class
  darkMode: 'class', 
  content: [
    // Tells Tailwind where to look for class names to generate CSS
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Defines our accent color for a professional look
      colors: {
        'accent-cyan': {
          500: '#00BCD4', 
          600: '#00A8B8', 
        },
      }
    },
  },
  plugins: [],
}