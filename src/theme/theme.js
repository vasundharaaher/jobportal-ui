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
      default: colors.white,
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
});

export default theme;
