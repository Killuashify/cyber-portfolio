import {
  Box,
  Typography,
  Stack,
  LinearProgress,
  Chip,
  styled,
  keyframes,
} from "@mui/material";

// --- ANIMATIONS ---
export const scan = keyframes`
  0% { background-position: 0% 0%; }
  100% { background-position: 0% 100%; }
`;

// --- LAYOUT ---
export const PageHeader = styled(Typography)({
  fontFamily: "monospace",
  fontWeight: 900,
  color: "#fff",
  letterSpacing: "-2px",
});

export const PageSubHeader = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontFamily: "monospace",
  marginTop: theme.spacing(1),
}));

// --- FILTERS ---
export const FilterContainer = styled(Stack)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  flexDirection: "row",
  gap: theme.spacing(2),
}));

export const FilterItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ theme, active }) => ({
  cursor: "pointer",
  fontFamily: "monospace",
  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
  borderBottom: `1px solid ${active ? theme.palette.primary.main : "transparent"}`,
  fontSize: "0.8rem",
  transition: "all 0.2s ease",
  "&:hover": {
    color: "#fff",
  },
}));

// --- PROJECT CARD ---
interface ProjectCardProps {
  isLocked?: boolean;
}

export const ProjectCard = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isLocked",
})<ProjectCardProps>(({ theme, isLocked }) => ({
  position: "relative",
  border: `1px solid ${isLocked ? "#333" : "#444"}`,
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  padding: theme.spacing(3),
  height: "100%",
  transition: "all 0.3s ease",
  cursor: isLocked ? "not-allowed" : "pointer",
  overflow: "hidden",
  opacity: isLocked ? 0.7 : 1,
  backgroundImage:
    "linear-gradient(rgba(204, 255, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(204, 255, 0, 0.03) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
  "&:hover": {
    borderColor: isLocked
      ? theme.palette.error.main
      : theme.palette.primary.main,
    transform: isLocked ? "none" : "translateY(-5px)",
    boxShadow: isLocked ? "none" : `0 10px 30px rgba(0, 0, 0, 0.5)`,
    "& .scan-line": { opacity: 1 },
  },
}));

export const ScanLine = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background:
    "linear-gradient(to bottom, transparent, rgba(204, 255, 0, 0.1), transparent)",
  opacity: 0,
  pointerEvents: "none",
  backgroundSize: "100% 200%",
  animation: `${scan} 2s linear infinite`,
  transition: "opacity 0.3s",
});

// --- CARD CONTENT ---
export const CardHeader = styled(Stack)({
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "flex-start",
});

export const ProjectID = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontFamily: "monospace",
  fontSize: "0.75rem",
}));

export const ProjectTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isLocked",
})<{ isLocked?: boolean }>(({ theme, isLocked }) => ({
  color: "#fff",
  fontFamily: "monospace",
  fontWeight: "bold",
  marginBottom: theme.spacing(2),
  filter: isLocked ? "blur(5px)" : "none",
}));

export const ProjectDesc = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isLocked",
})<{ isLocked?: boolean }>(({ theme, isLocked }) => ({
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(3),
  fontFamily: "monospace",
  minHeight: "3em",
  filter: isLocked ? "blur(3px)" : "none",
  fontSize: "0.875rem",
}));

// --- CHIPS & PROGRESS ---
export const StatusChip = styled(Box)<{ status: string }>(({
  theme,
  status,
}) => {
  let color = theme.palette.primary.main;
  if (status === "CLASSIFIED") color = theme.palette.error.main;
  if (status === "IN_PROGRESS") color = theme.palette.secondary.main;
  if (status === "CORRUPTED") color = theme.palette.text.secondary;

  return {
    display: "inline-block",
    padding: "2px 8px",
    fontSize: "0.6rem",
    fontFamily: "monospace",
    border: `1px solid ${color}`,
    color: color,
    marginBottom: "1rem",
    letterSpacing: "1px",
    boxShadow: `0 0 5px ${color}40`,
  };
});

export const LockOverlay = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 10,
  background: "rgba(0,0,0,0.7)",
  backdropFilter: "blur(3px)",
});

export const LockText = styled(Typography)<{ status: string }>(
  ({ theme, status }) => ({
    fontFamily: "monospace",
    color:
      status === "CORRUPTED"
        ? theme.palette.text.secondary
        : theme.palette.error.main,
    fontSize: "0.75rem",
  }),
);

export const ProgressContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

export const ProgressLabel = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
  fontFamily: "monospace",
  fontSize: "0.75rem",
}));

export const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
  backgroundColor: `${theme.palette.secondary.main}1a`,
  height: 2,
  "& .MuiLinearProgress-bar": {
    backgroundColor: theme.palette.secondary.main,
  },
}));

export const TechStack = styled(Stack, {
  shouldForwardProp: (prop) => prop !== "isLocked",
})<{ isLocked?: boolean }>(({ theme, isLocked }) => ({
  flexDirection: "row",
  gap: theme.spacing(1),
  flexWrap: "wrap",
  marginBottom: theme.spacing(3),
  opacity: isLocked ? 0.3 : 1,
}));

export const TechChip = styled(Chip)({
  backgroundColor: "rgba(255,255,255,0.05)",
  color: "#ccc",
  fontFamily: "monospace",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 0,
  height: "24px",
  "& .MuiChip-label": {
    padding: "0 8px",
    fontSize: "0.7rem",
  },
});
