import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import { Box, Button, Container, Typography } from "@mui/material";

const NotFound = () => {
    const { t } = useTranslation();

    return (
        <Container>
            <Box sx={{ py: 12, textAlign: "center" }}>
                <Typography
                    variant="h1"
                    sx={{ fontSize: { xs: "4rem", md: "6rem" }, mb: 1 }}>
                    404
                </Typography>

                <Typography
                    variant="h4"
                    component="h1"
                    gutterBottom>
                    {t("notFound.title")}
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mb: 3 }}>
                    {t("notFound.hint")}
                </Typography>

                <Button
                    component={RouterLink}
                    to="/"
                    variant="contained"
                    size="large">
                    {t("notFound.back")}
                </Button>
            </Box>
        </Container>
    );
};

export default NotFound;
