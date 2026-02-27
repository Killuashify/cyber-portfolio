import { Box, Container, styled, keyframes } from "@mui/material";

export const scanAnimation = keyframes`
  0% { transform: translateY(-100%); opacity: 0; }
  50% { opacity: 0.5; }
  100% { transform: translateY(100%); opacity: 0; }
`;

export const pulseBorder = keyframes`
  0% { border-color: rgba(204, 255, 0, 0.3); box-shadow: 0 0 5px rgba(204, 255, 0, 0.1); }
  50% { border-color: rgba(204, 255, 0, 0.8); box-shadow: 0 0 15px rgba(204, 255, 0, 0.3); }
  100% { border-color: rgba(204, 255, 0, 0.3); box-shadow: 0 0 5px rgba(204, 255, 0, 0.1); }
`;

export const LayoutWrapper = styled(Box)({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  zIndex: 1,
});

export const HoloContainer = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 10,
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
}));

export const HoloPanel = styled(Box)(({ theme }) => ({
  position: "relative",
  background: "rgba(10, 10, 10, 0.6)",
  backdropFilter: "blur(10px)",
  border: `1px solid ${theme.palette.divider}`,
  borderTop: `2px solid ${theme.palette.primary.main}`,
  padding: theme.spacing(4),
  overflow: "hidden",
  clipPath:
    "polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)",
  animation: `${pulseBorder} 4s infinite ease-in-out`,

  "&::before": {
    content: '"SYS_MAIN_DISPLAY // V.2.0"',
    position: "absolute",
    bottom: 5,
    right: 30,
    fontSize: "0.6rem",
    color: theme.palette.primary.main,
    opacity: 0.7,
    fontFamily: '"JetBrains Mono", monospace',
    letterSpacing: "2px",
  },
}));

export const ScanLine = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "50%",
  background: `linear-gradient(to bottom, transparent, ${theme.palette.primary.main} 1%, transparent)`,
  opacity: 0.1,
  pointerEvents: "none",
  animation: `${scanAnimation} 6s linear infinite`,
  zIndex: 2,
}));

export const TechGrid = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundImage:
    "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
  backgroundSize: "40px 40px",
  pointerEvents: "none",
  zIndex: 0,
});

export const ContentWrapper = styled(Box)({
  position: "relative",
  zIndex: 20,
});
