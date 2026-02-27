import { styled } from "@mui/material/styles";
import { Button } from "@mui/material";

export const CyberButtonRoot = styled(Button)(({ theme }) => ({
  position: "relative",
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: "1rem",
  fontWeight: 800,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  lineHeight: 1,
  color: "#000",
  backgroundColor: theme.palette.primary.main,
  border: "none",
  borderRadius: 0,
  padding: "16px 32px",
  cursor: "pointer",
  clipPath: `polygon(
    0 0, 
    100% 0, 
    100% calc(100% - 20px), 
    calc(100% - 20px) 100%, 
    0 100%
  )`,
  transition: "all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  overflow: "hidden",
  borderLeft: "4px solid rgba(0,0,0,0.2)",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-150%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
    transform: "skewX(-20deg)",
    transition: "left 0.5s ease",
    zIndex: 1,
  },
  "&:hover": {
    backgroundColor: "#fff",
    color: "#000",
    filter: `drop-shadow(0 0 10px ${theme.palette.primary.main})`,
    transform: "translate(-2px, -2px)",
    "&::after": {
      left: "150%",
      transition: "left 0.4s ease-in-out",
    },
  },
  "&:active": {
    transform: "translate(1px, 1px)",
    filter: "none",
    backgroundColor: theme.palette.primary.dark,
  },
  "&.Mui-disabled": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    color: "rgba(255, 255, 255, 0.3)",
    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    cursor: "not-allowed",
    pointerEvents: "none",
  },
}));
