export const primary = "#FF533F";
export const onPrimary = "#FFFFFF";
export const surface = "#FFFFFF";
export const surfaceVariant = "#F5F5F5";
export const outline = "#252323ff";
export const outlineVariant = "#503737ff";
export const onSurfaceVariant = "#666666";
export const onSurface = "#1A1A1A";
export const error = "#D32F2F";

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
  },
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
} as const;

export const shadow = {
  soft: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  medium: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
} as const;

export const theme = {
  primary,
  onPrimary,
  surface,
  surfaceVariant,
  outline,
  outlineVariant,
  onSurfaceVariant,
  onSurface,
  error,
  spacing,
  typography,
  borderRadius,
  shadow,
};
