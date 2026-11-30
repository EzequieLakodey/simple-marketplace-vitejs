import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1f2937",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#c2703d",
            contrastText: "#ffffff",
        },
        background: {
            default: "#faf9f7",
            paper: "#ffffff",
        },
        text: {
            primary: "#1f2937",
            secondary: "#6b7280",
        },
        divider: "#e7e2da",
    },
    typography: {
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
    },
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
