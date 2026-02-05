import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)", // #0a0a0a
        foreground: "var(--foreground)", // #ececec
        offwhite: "#ececec",
        charcoal: "#0a0a0a",
      },
    },
  },
  plugins: [],
};
export default config;
