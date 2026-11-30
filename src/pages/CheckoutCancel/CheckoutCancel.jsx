import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    Container,
    Paper,
    Typography,
} from "@mui/material";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

const CheckoutCancel = () => {
    const { t } = useTranslation();

    return (
        <Container maxWidth="sm">
            <Box sx={{ py: { xs: 5, md: 8 } }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, sm: 5 },
                        textAlign: "center",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 4,
                    }}>
                    <CancelOutlinedIcon
                        color="warning"
                        sx={{ fontSize: 64, mb: 2 }}
                    />

                    <Typography
                        variant="h4"
                        component="h1"
                        gutterBottom>
                        {t("checkout.cancelTitle")}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {t("checkout.cancelMessage")}
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            gap: 1,
                            justifyContent: "center",
                            flexWrap: "wrap",
                        }}>
                        <Button
                            component={RouterLink}
                            to="/cart"
                            variant="contained">
                            {t("checkout.backToCart")}
                        </Button>

                        <Button
                            component={RouterLink}
                            to="/"
                            variant="outlined">
                            {t("checkout.continueShopping")}
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default CheckoutCancel;
