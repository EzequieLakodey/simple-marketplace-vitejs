import { useTranslation } from "react-i18next";

// Material Ui
import { Box, Container, Typography } from "@mui/material";

const AdminPage = () => {
    const { t } = useTranslation();

    return (
        <Box component="main">
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom>
                    {t("admin.title")}
                </Typography>

                <Typography color="text.secondary">
                    {t("admin.placeholder")}
                </Typography>
            </Container>
        </Box>
    );
};

export default AdminPage;
