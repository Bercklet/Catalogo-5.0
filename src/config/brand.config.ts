export const brandConfig = {
  brand: {
    name: "MAISON",
    tagline: "Luxury Ready-to-Wear",
    locale: "es-CO",
    currency: "COP",
    currencySymbol: "$",
  },

  colors: {
    primary: "#0A0A0A",
    secondary: "#F8F6F2",
    accent: "#C9A96E",
    surface: "#FFFFFF",
    border: "#E8E4DC",
    text: {
      primary: "#1A1A1A",
      secondary: "#888888",
      inverse: "#FFFFFF",
    },
  },

  typography: {
    fontDisplay: {
      family: "'Cormorant Garamond', serif",
      googleFont: "Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300",
    },
    fontUi: {
      family: "'DM Sans', sans-serif",
      googleFont: "DM+Sans:wght@300;400;500",
    },
  },

  ui: {
    borderRadius: {
      sm: "4px",
      md: "8px",
      lg: "16px",
    },
  },

  catalog: {
    productsPerPage: 12,
  },
} as const;

export type BrandConfig = typeof brandConfig;