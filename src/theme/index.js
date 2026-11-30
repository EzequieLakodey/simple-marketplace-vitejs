import { createTheme } from "@mui/material/styles";

const typography = {
    fontFamily: "'Poppins', system-ui, -apple-system, sans-serif",
    h1: {
        fontFamily: "'DM Serif Display', Georgia, serif",
        fontSize: "3rem",
        lineHeight: 1.08,
        fontWeight: 400,
    },
    h2: {
        fontFamily: "'DM Serif Display', Georgia, serif",
        fontSize: "2.25rem",
        lineHeight: 1.15,
        fontWeight: 400,
    },
    h3: {
        fontFamily: "'DM Serif Display', Georgia, serif",
        fontWeight: 400,
    },
    h4: {
        fontFamily: "'DM Serif Display', Georgia, serif",
        fontWeight: 400,
    },
    button: {
        textTransform: "none",
        fontWeight: 600,
    },
};

export const getTheme = (mode) => {
    const isDark = mode === "dark";

    return createTheme({
        palette: {
            mode,
            primary: isDark
                ? { main: "#e7e9ed", contrastText: "#14181d" }
                : { main: "#1f2937", contrastText: "#ffffff" },
            secondary: isDark
                ? { main: "#e0905c", contrastText: "#14181d" }
                : { main: "#c2703d", contrastText: "#ffffff" },
            background: isDark
                ? { default: "#0f1115", paper: "#161a20" }
                : { default: "#faf9f7", paper: "#ffffff" },
            text: isDark
                ? { primary: "#f2f3f5", secondary: "#a3aab4" }
                : { primary: "#1f2937", secondary: "#6b7280" },
            divider: isDark ? "#2a303a" : "#e7e2da",
            surfaceMuted: isDark ? "#1c2129" : "#f3f1ec",
            imageSurface: isDark ? "#20252e" : "#f5f3ef",
            heroSurface: isDark ? "#181d24" : "#f3efe8",
            shadow: isDark
                ? "rgba(0, 0, 0, 0.45)"
                : "rgba(31, 41, 55, 0.10)",
        },
        typography,
        shape: {
            borderRadius: 12,
        },
        components: {
            MuiButton: {
                defaultProps: {
                    disableElevation: true,
                },
                styleOverrides: {
                    root: {
                        borderRadius: 999,
                        paddingInline: 22,
                    },
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: 16,
                    },
                },
            },
            MuiAppBar: {
                defaultProps: {
                    elevation: 0,
                    color: "transparent",
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                    },
                },
            },
        },
    });
};

export const theme = getTheme("light");
