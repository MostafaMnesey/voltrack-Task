const flowbiteReact = require("flowbite-react/plugin/tailwindcss");

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ".flowbite-react\\class-list.json",
  ],
  theme: {
    extend: {
      colors: {
        mainColor: "#40C1BD",
        darkGreen: "#236A68",
        subColor: "#F6D776",
        txtGray: "#676767",
        hoverSubColor: "#E7BF46",
        textColor: "#1B514F",
        grayy: "#4C4C4C",
        bluee: "#40C1BD",
        "txt-black": "#1F1F1F",
        "txt-op-0": "#696969",
        input: "#F5F5F5",
        redd: "#FF0000",
      },
      backgroundImage: {
        side: "url('/imgs/side.png')",
      },
    },
  },
  plugins: [require("flowbite/plugin"), flowbiteReact],
};
