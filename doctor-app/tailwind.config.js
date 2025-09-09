/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
   "compilerOptions": {
    "jsx": "react-native" // or "react-native"
  },
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}

