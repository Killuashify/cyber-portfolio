import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

export const TerminalWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: "#050505",
  border: `1px solid ${theme.palette.primary.main}`,
  padding: theme.spacing(3),
  fontFamily: '"JetBrains Mono", monospace',
  minHeight: "450px",
  maxHeight: "600px",
  display: "flex",
  flexDirection: "column",
  boxShadow: `inset 0 0 20px rgba(204, 255, 0, 0.05), 0 0 15px rgba(204, 255, 0, 0.1)`,
  position: "relative",
  overflow: "hidden",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))",
    backgroundSize: "100% 2px, 3px 100%",
    pointerEvents: "none",
  },
}));

export const LogContainer = styled(Box)({
  flexGrow: 1,
  overflowY: "auto",
  marginBottom: "1rem",
  paddingRight: "10px",
  "&::-webkit-scrollbar": { width: "4px" },
  "&::-webkit-scrollbar-thumb": { backgroundColor: "#333" },
});

export const HiddenInput = styled("input")({
  background: "transparent",
  border: "none",
  color: "#ccff00",
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: "1rem",
  outline: "none",
  width: "100%",
  caretColor: "#ccff00",
});

export const Prompt = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  marginRight: "8px",
  fontWeight: "bold",
  display: "flex",
  alignItems: "center",
}));
