// React
import { createContext, useContext, useEffect, useMemo, useState } from "react";

// Material Ui
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";

// Theme
import { getTheme } from "../../theme";

// PropTypes
import PropTypes from "prop-types";

const ColorModeContext = createContext({
    mode: "light",
    toggleColorMode: () => {},
});

const getInitialMode = () => {
    try {
        const stored = localStorage.getItem("color-mode");
        if (stored === "light" || stored === "dark") {
            return stored;
        }
    } catch {
        // Ignore storage errors
    }

    return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches
        ? "dark"
        : "light";
};

export const ColorModeProvider = ({ children }) => {
    const [mode, setMode] = useState(getInitialMode);

    useEffect(() => {
        try {
            localStorage.setItem("color-mode", mode);
        } catch {
            // Ignore storage errors
        }

        const meta = document.querySelector("meta[name=\"theme-color\"]");
        if (meta) {
            meta.setAttribute(
                "content",
                mode === "dark" ? "#0f1115" : "#faf9f7"
            );
        }
    }, [mode]);

    const toggleColorMode = () => {
        setMode((previousMode) =>
            previousMode === "light" ? "dark" : "light"
        );
    };

    const theme = useMemo(() => getTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
};

ColorModeProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export const useColorMode = () => useContext(ColorModeContext);
