import {
  Box,
  Typography,
  TextField,
  Alert,
  styled,
  keyframes,
} from "@mui/material";
import { CyberButton } from "../../components/CyberButton";

export const pulse = keyframes`
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
`;

export const UplinkContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

export const HeaderStack = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  marginBottom: theme.spacing(1),
}));

export const StatusLight = styled(Box)(({ theme }) => ({
  width: 10,
  height: 10,
  borderRadius: "50%",
  backgroundColor: theme.palette.primary.main,
  boxShadow: `0 0 8px ${theme.palette.primary.main}`,
  marginRight: 10,
  animation: `${pulse} 1.5s infinite`,
}));

export const ConnectionText = styled(Typography)(({ theme }) => ({
  letterSpacing: 3,
  color: theme.palette.primary.main,
  fontVariant: "overline",
}));

export const UplinkHeader = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

export const UplinkDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontFamily: "monospace",
}));

export const TerminalInput = styled(TextField)(({ theme }) => ({
  "& .MuiInputBase-root": {
    color: "#fff",
    fontFamily: '"JetBrains Mono", monospace',
    borderRadius: 0,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.07)",
    },
    "& fieldset": {
      borderColor: "rgba(255, 255, 255, 0.2)",
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 10px ${theme.palette.primary.main}`,
    },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.5)",
    fontFamily: '"JetBrains Mono", monospace',
    textTransform: "uppercase",
    "&.Mui-focused": {
      color: theme.palette.primary.main,
    },
  },
  "& .MuiFormHelperText-root": {
    fontFamily: '"JetBrains Mono", monospace',
  },
}));

export const SuccessAlert = styled(Alert)(({ theme }) => ({
  borderRadius: 0,
  marginBottom: theme.spacing(4),
  color: theme.palette.primary.main,
  borderColor: theme.palette.primary.main,
  backgroundColor: "rgba(204, 255, 0, 0.05)",
  fontFamily: "monospace",
  "& .MuiAlert-icon": {
    color: theme.palette.primary.main,
  },
}));

export const SubmitButton = styled(CyberButton)({
  width: "100%",
});

export const ButtonContainer = styled(Box)(({ theme }) => ({
  paddingTop: theme.spacing(2),
}));
