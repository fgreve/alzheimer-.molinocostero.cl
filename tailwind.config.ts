import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0369A1",
        "primary-light": "#7DD3FC",
        accent: "#D97706",
        "bg-main": "#FEF3C7",
        "text-primary": "#0C4A6E",
      },
    },
  },
  plugins: [],
};
export default config;
