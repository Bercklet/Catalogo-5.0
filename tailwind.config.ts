import type { Config } from "tailwindcss";
import { brandConfig } from "./src/config/brand.config";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: brandConfig.colors.primary,
          secondary: brandConfig.colors.secondary,
          accent: brandConfig.colors.accent,
        },
      },
      fontFamily: {
        display: [brandConfig.typography.fontDisplay.family],
        ui: [brandConfig.typography.fontUi.family],
      },
      borderRadius: brandConfig.ui.borderRadius,
    },
  },
  plugins: [],
};

export default config;