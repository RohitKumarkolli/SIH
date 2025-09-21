// styles.js
import { StyleSheet } from "react-native";

const colors = {
  primary: "#2E7D32", // Green - agriculture theme
  secondary: "#FFB300", // Yellow - harvest vibe
  background: "#F5F5F5",
  textDark: "#212121",
  textLight: "#757575",
  white: "#FFFFFF",
  error: "#D32F2F",
  success: "#388E3C",
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

const typography = {
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textDark,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textDark,
  },
  body: {
    fontSize: 16,
    color: colors.textLight,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.white,
  },
};

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: "center",
    marginTop: spacing.md,
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: "center",
    marginTop: spacing.md,
  },
  buttonText: {
    ...typography.buttonText,
  },
});

export { colors, spacing, typography, globalStyles };
