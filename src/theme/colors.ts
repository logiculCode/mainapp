export const LightTheme = {
  primary: "#1E3A8A", // deep indigo
  secondary: "#2563EB", // bright blue
  accent: "#F59E0B", // warm amber
  background: "#E2E8F0", // darker off-white
  surface: "#FFFFFF", // clean white
  textPrimary: "#111827", // dark slate
  textSecondary: "#6B7280", // muted gray
  border: "#E5E7EB", // light gray
};

export const DarkTheme = {
  primary: "#60A5FA", // lighter blue
  secondary: "#3B82F6", // medium blue
  accent: "#FBBF24", // lighter amber
  background: "#0F172A", // deep dark blue
  surface: "#1E293B", // dark slate
  textPrimary: "#F1F5F9", // light gray
  textSecondary: "#CBD5E1", // lighter gray
  border: "#334155", // medium gray
};

export type Theme = typeof LightTheme;

export const Colors = LightTheme;
export default Colors;
