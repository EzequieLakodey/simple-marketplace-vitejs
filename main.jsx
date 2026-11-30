import { createRoot } from "react-dom/client";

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
import { ColorModeProvider } from "./src/context/ColorMode/ColorModeContext";

/* Imports */
const root = createRoot(document.getElementById("app"));

root.render(
    <ColorModeProvider>
        <AuthProvider>
            <App />
        </AuthProvider>
    </ColorModeProvider>
);
