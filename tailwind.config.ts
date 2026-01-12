
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        relgreen: "#2F6B4F",
        relgold: "#C8A24D",
        reltext: "#1F2933",
      },
    },
  },
  plugins: [],
};

export default config;
