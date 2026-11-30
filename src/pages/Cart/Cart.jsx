// React Router Dom
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import { Box, Button, Container, Typography } from "@mui/material";

// Components
import Cart from "../../components/Cart/Cart";

// Context
import { useCart } from "../../context/Cart/CartContext";

/* Imports */

function CartPage() {
    const { cart } = useCart();

    if (cart.length === 0) {
        return (
            <Container>
                <Box sx={{ py: 8, textAlign: "center" }}>
                    <Typography
                        variant="h5"
                        component="h1"
                        gutterBottom>
                        Your cart is empty
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        Add some products to start shopping.
                    </Typography>

                    <Button
                        component={RouterLink}
                        to="/"
                        variant="contained">
                        Browse products
                    </Button>
                </Box>
            </Container>
        );
    }

    return (
        <main>
            <Cart />
        </main>
    );
}

export default CartPage;
