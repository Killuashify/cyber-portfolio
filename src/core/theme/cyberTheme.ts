import { createTheme } from "@mui/material/styles";

const COLORS = {
  neonGreen: "#ccff00",
  cyberBlue: "#00d0ff",
  alertRed: "#ff003c",
  darkBg: "#050505",
  panelBg: "rgba(10, 10, 10, 0.6)",
  textMain: "#ffffff",
  textMuted: "#888888",
};

export const cyberTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: COLORS.neonGreen, contrastText: "#000" },
    secondary: { main: COLORS.cyberBlue },
    error: { main: COLORS.alertRed },
    background: { default: COLORS.darkBg, paper: COLORS.panelBg },
    text: { primary: COLORS.textMain, secondary: COLORS.textMuted },
  },
  typography: {
    fontFamily: '"JetBrains Mono", monospace',
    h1: {
      fontFamily: '"Share Tech Mono", monospace',
      fontWeight: 900,
      textTransform: "uppercase",
      letterSpacing: "4px",
    },
    h2: {
      fontFamily: '"Share Tech Mono", monospace',
      fontWeight: 900,
      textTransform: "uppercase",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "@import": [
          "url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Share+Tech+Mono&display=swap')",
        ],
        body: {
          backgroundColor: `${COLORS.darkBg} !important`,
          margin: 0,
          minHeight: "100vh",
          position: "relative",
          overflowX: "hidden",
          color: "#fff",

          "& #root": {
            position: "relative",
            zIndex: 1,
          },

          "&::before": {
            content: '""',
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -2,
            background: `
              /* 1. Плотные горизонтальные линии (как в Архивах) */
              repeating-linear-gradient(
                0deg,
                rgba(0, 0, 0, 0.15) 0px,
                rgba(0, 0, 0, 0.15) 1px,
                transparent 1px,
                transparent 2px
              ),
              /* 2. Яркое зеленое свечение по центру сверху */
              radial-gradient(circle at 50% 0%, rgba(204, 255, 0, 0.25) 0%, transparent 75%),
              /* 3. Тонкая сетка */
              linear-gradient(rgba(204, 255, 0, 0.05) 1.5px, transparent 1.5px),
              linear-gradient(90deg, rgba(204, 255, 0, 0.05) 1.5px, transparent 1.5px)
            `,
            backgroundSize: "100% 2px, 100% 100%, 45px 45px, 45px 45px",
            backgroundAttachment: "fixed",
            pointerEvents: "none",
          },

          "&::after": {
            content: '""',
            position: "fixed",
            top: "-100%",
            left: "-100%",
            width: "300%",
            height: "300%",
            backgroundImage: `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAUVBMVEWFhYWDg4N3d3dtbW17e3t1dXVdfX1tfX1scXFzcXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXFscXF3BdsfAAAAAnRSTlMAnI8q798AAAAXSURBVHgBY2AAAZhAZmYmEIBZhmBiAAMsAAbf6yS6AAAAAElFTkSuQmCC")`,
            opacity: 0.04,
            pointerEvents: "none",
            animation: "noise 0.2s infinite steps(1)",
            zIndex: -1,
          },

          scrollbarColor: `${COLORS.neonGreen} ${COLORS.darkBg}`,
          "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
            width: "8px",
            height: "8px",
          },
          "&::-webkit-scrollbar-track, & *::-webkit-scrollbar-track": {
            background: COLORS.darkBg,
          },
          "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
            backgroundColor: COLORS.neonGreen,
            borderRadius: 0,
          },
        },
        "@keyframes noise": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "20%": { transform: "translate(-10%, 5%)" },
          "30%": { transform: "translate(5%, -10%)" },
          "100%": { transform: "translate(0, 0)" },
        },
      },
    },
  },
});
