import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import { Box, Button, Container, Typography } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

// Components
import Cart from "../../components/Cart/Cart";

// Context
import { useCart } from "../../context/Cart/CartContext";

/* Imports */

function CartPage() {
    const { t } = useTranslation();
    const { cart } = useCart();

    if (cart.length === 0) {
        return (
            <Container>
                <Box sx={{ py: 10, textAlign: "center" }}>
                    <ShoppingBagOutlinedIcon
                        sx={{ fontSize: 56, color: "text.secondary", mb: 2 }}
                    />

                    <Typography
                        variant="h4"
                        component="h1"
                        gutterBottom>
                        {t("cart.empty")}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {t("cart.emptyHint")}
                    </Typography>

                    <Button
                        component={RouterLink}
                        to="/"
                        variant="contained"
                        size="large">
                        {t("cart.browse")}
                    </Button>
                </Box>
            </Container>
        );
    }

    return (
        <Box component="main">
            <Cart />
        </Box>
    );
}

export default CartPage;
