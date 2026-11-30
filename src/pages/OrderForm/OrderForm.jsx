import { useTranslation } from "react-i18next";

// Material Ui
import { Box, Container, Typography } from "@mui/material";

// Components
import OrderCreator from "../../components/OrderCreator/OrderCreator";

const OrderForm = () => {
    const { t } = useTranslation();

    return (
        <Box component="main">
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    color="text.secondary"
                    sx={{ mb: 3 }}>
                    {t("checkout.subtitle")}
                </Typography>

                <OrderCreator />
            </Container>
        </Box>
    );
};

export default OrderForm;
