import { createTheme } from "@mui/material/styles";
import colors from "./colors";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: colors.primary,
      dark: colors.primaryHover,
      contrastText: colors.white,
    },
    secondary: {
      main: colors.primaryHover,
      dark: colors.primary,
      contrastText: colors.white,
    },
    background: {
      default: colors.page,
      paper: colors.white,
    },
    text: {
      primary: colors.darkText,
      secondary: colors.mutedText,
    },
    divider: colors.border,
    info: {
      main: colors.info,
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 750, letterSpacing: "-0.045em" },
    h2: { fontWeight: 750, letterSpacing: "-0.04em" },
    h3: { fontWeight: 740, letterSpacing: "-0.035em" },
    h4: { fontWeight: 720, letterSpacing: "-0.025em" },
    h5: { fontWeight: 700, letterSpacing: "-0.02em" },
    h6: { fontWeight: 680, letterSpacing: "-0.01em" },
    button: { fontWeight: 650 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
        body: {
          minWidth: 320,
          backgroundColor: colors.page,
          color: colors.darkText,
        },
        "::selection": {
          color: colors.white,
          backgroundColor: colors.primary,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 40,
          borderRadius: 10,
          paddingInline: 18,
          textTransform: "none",
          boxShadow: "none",
          transition: "background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease",
        },
        contained: {
          "&:hover": {
            boxShadow: "0 8px 18px rgba(37, 99, 235, 0.2)",
            transform: "translateY(-1px)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${colors.border}`,
          borderRadius: 16,
          boxShadow: "0 8px 24px rgba(15, 23, 42, 0.045)",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: colors.white,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderBottom: `1px solid ${colors.border}`,
        },
      },
    },
  },
});

export default theme;
