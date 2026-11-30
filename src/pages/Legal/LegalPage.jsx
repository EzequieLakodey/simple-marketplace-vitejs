import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import {
    Alert,
    Box,
    Button,
    Container,
    Paper,
    Typography,
} from "@mui/material";

// PropTypes
import PropTypes from "prop-types";

const LegalPage = ({ titleKey, bodyKey }) => {
    const { t } = useTranslation();

    return (
        <Box component="main">
            <Container
                maxWidth="md"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom>
                    {t(titleKey)}
                </Typography>

                <Alert
                    severity="info"
                    sx={{ mb: 3 }}>
                    {t("legal.demoNotice")}
                </Alert>

                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, sm: 4 },
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 4,
                    }}>
                    <Typography
                        color="text.secondary"
                        sx={{ whiteSpace: "pre-line" }}>
                        {t(bodyKey)}
                    </Typography>
                </Paper>

                <Button
                    component={RouterLink}
                    to="/"
                    variant="text"
                    sx={{ mt: 3 }}>
                    {t("notFound.back")}
                </Button>
            </Container>
        </Box>
    );
};

LegalPage.propTypes = {
    titleKey: PropTypes.string.isRequired,
    bodyKey: PropTypes.string.isRequired,
};

export default LegalPage;
