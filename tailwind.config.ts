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
          surface: brandConfig.colors.surface || "#FFFFFF",
          border: brandConfig.colors.border || "#E5E5E5",
          text: brandConfig.colors.text?.primary || "#1A1A1A",
          muted: brandConfig.colors.text?.secondary || "#888888",
        },
      },
      fontFamily: {
        display: [brandConfig.typography.fontDisplay.family],
        ui: [brandConfig.typography.fontUi.family],
      },
      borderRadius: brandConfig.ui.borderRadius || {
        sm: "4px",
        md: "8px",
        lg: "16px",
      },
    },
  },
  plugins: [],
};

export default config;