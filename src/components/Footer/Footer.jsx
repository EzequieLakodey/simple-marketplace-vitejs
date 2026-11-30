import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import {
    Box,
    Container,
    Divider,
    Link,
    Typography,
} from "@mui/material";

const Footer = () => {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                mt: 8,
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}>
            <Container maxWidth="lg">
                <Box
                    sx={{
                        py: 5,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 3,
                        justifyContent: "space-between",
                    }}>
                    <Box sx={{ maxWidth: 380 }}>
                        <Typography
                            variant="h6"
                            sx={{ fontFamily: "'DM Serif Display', serif" }}>
                            {t("brand.name")}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 1 }}>
                            {t("footer.tagline")}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                        }}>
                        <Link
                            href="https://github.com/EzequieLakodey/boomblegoom-ecommerce"
                            target="_blank"
                            rel="noopener noreferrer"
                            underline="hover"
                            color="inherit">
                            GitHub
                        </Link>

                        <Link
                            component={RouterLink}
                            to="/"
                            underline="hover"
                            color="inherit">
                            {t("home.heroCta")}
                        </Link>
                    </Box>
                </Box>

                <Divider />

                <Box
                    sx={{
                        py: 2,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        justifyContent: "space-between",
                    }}>
                    <Typography
                        variant="caption"
                        color="text.secondary">
                        {t("footer.rights", { year })}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary">
                        {t("footer.demo")}
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
