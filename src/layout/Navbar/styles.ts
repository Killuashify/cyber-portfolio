import { Box, Drawer, IconButton, ListItemText, styled } from "@mui/material";
import { NavLink } from "react-router-dom";

// --- LOGO ---
export const Logo = styled(Box)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 800,
  fontSize: "1.5rem",
  letterSpacing: "-0.05em",
  cursor: "pointer",
  userSelect: "none",
  textTransform: "uppercase",
  position: "relative",

  "& span": {
    color: "#fff",
  },

  "&:hover": {
    textShadow: `2px 0 ${theme.palette.secondary.main}, -2px 0 ${theme.palette.error.main}`,
  },
}));

// --- DESKTOP NAV ---
export const NavItem = styled(NavLink)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textDecoration: "none",
  fontSize: "1rem",
  fontWeight: 700,
  marginLeft: theme.spacing(4),
  position: "relative",
  transition: "all 0.3s ease",
  textTransform: "uppercase",
  letterSpacing: "0.1em",

  "&:hover": {
    color: theme.palette.primary.main,
    textShadow: `0 0 10px ${theme.palette.primary.main}`,
  },

  "&.active": {
    color: theme.palette.primary.main,
    "&::before": {
      content: '">"',
      position: "absolute",
      left: -15,
      color: theme.palette.primary.main,
      animation: "blink 1s infinite",
    },
  },

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

// --- MOBILE MENU ---
export const CyberDrawer = styled(Drawer)(({ theme }) => ({
  zIndex: theme.zIndex.modal + 1,
  "& .MuiDrawer-paper": {
    backgroundColor: "rgba(5, 5, 5, 0.95)",
    backdropFilter: "blur(10px)",
    borderLeft: `1px solid ${theme.palette.primary.main}`,
    width: "100%",
    maxWidth: 300,
    justifyContent: "center",
  },
}));

export const MobileMenuContainer = styled(Box)({
  textAlign: "center",
  position: "relative",
  height: "100%",
});

export const CloseMenuButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: 20,
  right: 20,
  color: theme.palette.primary.main,
}));

export const MobileNavWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  height: "100%",
});

export const MobileNavItemText = styled(ListItemText, {
  shouldForwardProp: (prop) => prop !== "isActive",
})<{ isActive?: boolean }>(({ theme, isActive }) => ({
  "& .MuiTypography-root": {
    color: isActive ? theme.palette.primary.main : "#fff",
    fontFamily: "monospace",
    fontWeight: 800,
    fontSize: "2.125rem",
    transition: "color 0.3s ease",
    "&:hover": {
      color: theme.palette.primary.main,
    },
  },
}));
