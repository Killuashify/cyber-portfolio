import { AnimatePresence } from "framer-motion";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { router } from "./router/routes";
import { cyberTheme } from "./core/theme/cyberTheme";

function App() {
  return (
    <ThemeProvider theme={cyberTheme}>
      <CssBaseline />

      <AnimatePresence mode="wait">
        <RouterProvider router={router} />
      </AnimatePresence>
    </ThemeProvider>
  );
}
export default App;
