import { Box, styled } from "@mui/material";

export const LayoutWrapper = styled(Box)({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  zIndex: 1,
  backgroundColor: "transparent",
});

export const MainContent = styled("main")(({ theme }) => ({
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
}));

export const FooterContainer = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(2),
  borderTop: `1px solid rgba(255, 255, 255, 0.1)`,
  marginTop: "auto",
  color: "rgba(255, 255, 255, 0.3)",
  fontSize: "0.75rem",
  fontFamily: "monospace",

  "& span": {
    color: theme.palette.primary.main,
  },
}));
