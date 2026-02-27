import { Box, Typography, Stack, Container, Divider, Grid, styled, keyframes } from "@mui/material";
import { CyberButton } from "../../components/CyberButton";

// --- ANIMATIONS ---
export const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

export const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

export const scanline = keyframes`
  0% { bottom: 100%; }
  100% { bottom: 0%; }
`;

// --- LAYOUT WRAPPERS (FIXED) ---
// Мы используем функциональные компоненты, чтобы передать пропсы по умолчанию. 
// Это современный стандарт React.

export const NexusContainer = (props: any) => (
  <Container maxWidth="lg" {...props} />
);

const StyledMainStack = styled(Stack)(({ theme }) => ({
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(6),
}));
export const MainStack = (props: any) => (
  <StyledMainStack spacing={8} {...props} />
);

export const MainGrid = (props: any) => (
  <Grid container spacing={4} {...props} />
);

export const DossierCol = (props: any) => (
  <Grid size={{ xs: 12, md: 5 }} {...props} />
);

export const SkillsCol = (props: any) => (
  <Grid size={{ xs: 12, md: 7 }} {...props} />
);

export const SkillsGrid = (props: any) => (
  <Grid container spacing={2} {...props} />
);

export const DossierContentStack = (props: any) => (
  <Stack spacing={3} {...props} />
);

// --- HERO SECTION ---
export const HeroSection = styled(Box)({ position: "relative" });

export const BackgroundTitle = styled(Typography)(({ theme }) => ({
  position: "absolute",
  top: -50,
  left: -10,
  fontSize: "3.5rem",
  opacity: 0.02,
  fontWeight: 900,
  pointerEvents: "none",
  [theme.breakpoints.up("md")]: { fontSize: "8rem" },
}));

export const SystemHeader = styled(Typography)(({ theme }) => ({
  fontFamily: "monospace",
  color: theme.palette.primary.main,
  opacity: 0.4,
  display: "block",
  marginBottom: theme.spacing(1),
  letterSpacing: "2px",
  fontSize: "0.7rem",
}));

export const TerminalBox = styled(Box)({
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: "0.85rem",
  color: "rgba(255, 255, 255, 0.7)",
  marginBottom: "1rem",
  paddingLeft: "1rem",
  borderLeft: `2px solid #333`,
});

export const TerminalLine = styled(Box)({ marginBottom: "4px" });

export const TerminalCursor = styled(Box)(({ theme }) => ({
  display: "inline-block",
  animation: `${blink} 1s infinite`,
  color: theme.palette.primary.main,
})) as typeof Box;

export const GlitchHeader = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "intensity",
})<{ intensity: number }>(({ theme, intensity }) => ({
  position: "relative",
  display: "inline-block",
  fontWeight: 900,
  textTransform: "uppercase",
  color: "#fff",
  mixBlendMode: "lighten",
  zIndex: 1,
  whiteSpace: "nowrap",
  letterSpacing: "-0.01em",
  fontSize: "1.25rem",
  marginBottom: theme.spacing(2),
  transition: "transform 0.05s linear",
  animation: `${float} 6s ease-in-out infinite`,
  transform:
    intensity > 0
      ? `translate(${(Math.random() - 0.5) * intensity}px, ${(Math.random() - 0.5) * intensity}px)`
      : "none",
  filter:
    intensity > 0 ? `hue-rotate(${intensity * 3}deg) brightness(1.5)` : "none",
  [theme.breakpoints.up("sm")]: { fontSize: "2.5rem" },
  [theme.breakpoints.up("md")]: { fontSize: "3.8rem" },
  [theme.breakpoints.up("lg")]: { fontSize: "4.5rem" },
  "&::before, &::after": {
    content: "attr(data-text)",
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    opacity: 0.8,
  },
  "&::before": {
    color: theme.palette.error.main,
    zIndex: -1,
    transform: "translate(-2px, 0)",
    clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
  },
  "&::after": {
    color: theme.palette.secondary.main,
    zIndex: -2,
    transform: "translate(2px, 0)",
    clipPath: "polygon(0 80%, 100% 20%, 100% 100%, 0 100%)",
  },
}));

export const HeroSlogan = styled(Typography)(({ theme }) => ({
  maxWidth: 650,
  color: theme.palette.text.secondary,
  borderLeft: `4px solid ${theme.palette.primary.main}`,
  paddingLeft: theme.spacing(2),
  marginBottom: theme.spacing(4),
  fontFamily: "monospace",
  fontWeight: "bold",
  textShadow: `0 0 10px ${theme.palette.primary.main}1a`,
  fontSize: "0.9rem",
  [theme.breakpoints.up("md")]: { fontSize: "1.2rem" },
}));

// --- INFO & DOSSIER ---
export const StatusBar = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  borderBottom: "1px solid #333",
  paddingBottom: theme.spacing(1),
  marginBottom: theme.spacing(4),
}));

export const StatusText = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontFamily: "monospace",
  fontSize: "0.75rem",
}));

export const DossierHeader = styled(Typography)(({ theme }) => ({
  color: "#fff",
  marginBottom: theme.spacing(2),
  fontFamily: "monospace",
  letterSpacing: 2,
  fontSize: "1.25rem",
  fontWeight: 500,
}));

export const InfoBlock = styled(Box)(({ theme }) => ({
  border: `1px solid ${theme.palette.primary.main}33`,
  background: `${theme.palette.primary.main}05`,
  padding: theme.spacing(3),
  position: "relative",
  overflow: "hidden",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "1px",
    background: `${theme.palette.primary.main}80`,
    animation: `${scanline} 4s linear infinite`,
    opacity: 0.5,
  },
}));

export const DossierDivider = styled(Divider)({
  borderColor: "rgba(204, 255, 0, 0.2)",
});

export const DossierLabel = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontSize: "0.75rem",
  fontFamily: "monospace",
}));

export const DossierValue = styled(Typography)({
  color: "white",
  fontFamily: "monospace",
  fontSize: "1rem",
  fontWeight: "bold",
});

export const DossierQuote = styled(Typography)({
  color: "#ccc",
  fontStyle: "italic",
  lineHeight: 1.6,
  fontFamily: "monospace",
  fontSize: "0.875rem",
});

export const ActionButtons = styled(Stack)(({ theme }) => ({
  flexDirection: "row",
  gap: theme.spacing(2),
  flexWrap: "wrap",
  paddingTop: theme.spacing(2),
}));

export const SecondaryCyberButton = styled(CyberButton)(({ theme }) => ({
  backgroundColor: "transparent",
  border: `1px solid ${theme.palette.primary.main}`,
  "&:hover": { backgroundColor: `${theme.palette.primary.main}1a` },
}));

// --- SKILLS ---
interface SkillCardProps {
  active?: boolean;
}

export const SkillCard = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<SkillCardProps>(({ theme, active }) => ({
  border: `1px solid ${active ? theme.palette.primary.main : "rgba(255, 255, 255, 0.1)"}`,
  backgroundColor: active
    ? `${theme.palette.primary.main}0d`
    : "rgba(0, 0, 0, 0.3)",
  padding: theme.spacing(2),
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",
  position: "relative",
  "&:hover": {
    borderColor: theme.palette.primary.main,
    background: `${theme.palette.primary.main}0d`,
    transform: "translateX(5px)",
    boxShadow: `0 0 15px ${theme.palette.primary.main}1a`,
  },
}));

export const SkillName = styled(Typography)({
  fontWeight: "bold",
  fontFamily: "monospace",
  color: "#fff",
});

export const SkillLevel = styled(Typography)(({ theme }) => ({
  fontFamily: "monospace",
  fontSize: "0.75rem",
  color: theme.palette.primary.main,
}));

export const DetailWindow = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(4),
  padding: theme.spacing(3),
  borderLeft: `2px solid ${theme.palette.primary.main}`,
  backgroundColor: `${theme.palette.primary.main}05`,
}));

export const DetailLabel = styled(DossierLabel)({
  display: "block",
  marginBottom: "8px",
  letterSpacing: "1px",
});

export const DetailText = styled(Typography)({
  color: "#eee",
  fontFamily: "monospace",
  minHeight: "3em",
});

// --- LOGS ---
export const LogContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.default,
  border: "1px solid #222",
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: "0.75rem",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.5),
}));

export const LogLine = styled(Typography)<{ highlight?: boolean }>(
  ({ theme, highlight }) => ({
    fontFamily: "inherit",
    color: highlight
      ? theme.palette.primary.main
      : theme.palette.text.secondary,
  }),
);