import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import { AppBar, Box, Container, Toolbar, Typography } from "@mui/material";

// Components
import CartButton from "./CartButton/CartButton";
import ColorModeToggle from "./ColorModeToggle/ColorModeToggle";
import DashBoard from "./DashBoard/DashBoard";
import LanguageSwitcher from "./LanguageSwitcher/LanguageSwitcher";
import Searcher from "./Searcher/Searcher";
import WishlistButton from "./WishlistButton/WishlistButton";

const Header = () => {
    const { t } = useTranslation();

    return (
        <AppBar
            position="sticky"
            sx={{
                bgcolor: "background.paper",
                borderBottom: "1px solid",
                borderColor: "divider",
                color: "text.primary",
            }}>
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        minHeight: { xs: 64, sm: 72 },
                        gap: 1.5,
                    }}>
                    <Box
                        component={RouterLink}
                        to="/"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.25,
                            textDecoration: "none",
                            color: "inherit",
                            mr: "auto",
                        }}>
                        <Box
                            sx={{
                                width: 34,
                                height: 34,
                                borderRadius: 2,
                                bgcolor: "secondary.main",
                                color: (theme) =>
                                    theme.palette.secondary.contrastText,
                                display: "grid",
                                placeItems: "center",
                                fontFamily: "'DM Serif Display', serif",
                                fontSize: 22,
                            }}>
                            S
                        </Box>

                        <Typography
                            variant="h6"
                            sx={{
                                fontFamily: "'DM Serif Display', serif",
                                fontWeight: 400,
                                letterSpacing: 0.2,
                            }}>
                            {t("brand.name")}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: { xs: "none", sm: "block" },
                            width: { sm: 280, md: 420 },
                        }}>
                        <Searcher />
                    </Box>

                    <LanguageSwitcher />
                    <ColorModeToggle />
                    <WishlistButton />
                    <CartButton />
                    <DashBoard />
                </Toolbar>

                <Box
                    sx={{
                        display: { xs: "block", sm: "none" },
                        pb: 1.5,
                    }}>
                    <Searcher />
                </Box>
            </Container>
        </AppBar>
    );
};

export default Header;
