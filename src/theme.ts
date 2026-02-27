import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#ccff00",
    },
    secondary: {
      main: "#00d0ff",
    },
    error: {
      main: "#ff003c",
    },
    background: {
      default: "#050505",
      paper: "rgba(0, 0, 0, 0.6)",
    },
    text: {
      primary: "#ffffff",
      secondary: "#aaaaaa",
    },
  },
  typography: {
    fontFamily: '"JetBrains Mono", monospace',
    h1: { fontWeight: 900 },
    h2: { fontWeight: 900 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          textTransform: "uppercase",
        },
      },
    },
  },
});
