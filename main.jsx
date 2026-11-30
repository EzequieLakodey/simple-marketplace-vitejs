import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// Fonts
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/dm-serif-display/400.css";

// App
import App from "./src/App";
import "./src/main.scss";
import "./src/i18n";

// Context
import { AuthProvider } from "./src/context/Auth/AuthContext";

// Theme
import { theme } from "./src/theme";

/* Imports */
const root = createRoot(document.getElementById("app"));

root.render(
    <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
            <App />
        </AuthProvider>
    </ThemeProvider>
);
