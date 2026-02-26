import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#2F6FA5", // sky blue
      },
      secondary: {
        main: "#14789B",
      },
      background: {
         default: "#EEF2F6",
        paper: "#FFFFFF",
      },
    },
    typography: {
      fontFamily: "Poppins, sans-serif",
      h3: {
        fontWeight: 700,
      },
    },
    shape: {
      borderRadius: 8,
    },
  });