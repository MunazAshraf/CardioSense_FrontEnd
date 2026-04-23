// /** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",   // Medical Blue
        danger: "#DC2626",    // Red
        success: "#16A34A",   // Green
      },
    },
  },
  plugins: [],
}
