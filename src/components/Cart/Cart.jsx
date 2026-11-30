// React Router Dom
import { useNavigate } from "react-router-dom";

// Material ui
import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Container,
    IconButton,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

// Context
import { useCart } from "../../context/Cart/CartContext";

/* Imports */

const Cart = () => {
    const {
        cart,
        cartTotal,
        incrementItem,
        decrementItem,
        removeItemFromCart,
        clearCart,
    } = useCart();
    const navigateToPage = useNavigate();

    return (
        <article>
            <Container maxWidth={"lg"}>
                <Grid>
                    <Container className="card-box-container">
                        {cart.map((item) => (
                            <Card
                                className="card-container"
                                key={item.id}>
                                <CardContent className="cart-cards-content">
                                    <CardMedia
                                        style={{ maxWidth: 50 }}
                                        component="img"
                                        image={item.image}
                                        alt={item.title}
                                        onError={(event) => {
                                            event.currentTarget.onerror = null;
                                            event.currentTarget.src =
                                                "/products/placeholder.svg";
                                        }}
                                    />

                                    <Container className="cart-typography-container">
                                        <Typography
                                            component="p"
                                            variant="inherit">
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            variant="inherit"
                                            component="p">
                                            ${item.price} each
                                        </Typography>
                                    </Container>

                                    <IconButton
                                        aria-label={`Decrease quantity of ${item.title}`}
                                        onClick={() => decrementItem(item.id)}>
                                        <RemoveIcon fontSize="small" />
                                    </IconButton>

                                    <Typography
                                        component="span"
                                        sx={{ minWidth: 24, textAlign: "center" }}>
                                        {item.count}
                                    </Typography>

                                    <IconButton
                                        aria-label={`Increase quantity of ${item.title}`}
                                        onClick={() => incrementItem(item.id)}>
                                        <AddIcon fontSize="small" />
                                    </IconButton>

                                    <Typography
                                        component="span"
                                        sx={{
                                            minWidth: 80,
                                            textAlign: "right",
                                            fontWeight: 600,
                                        }}>
                                        $
                                        {(item.price * item.count).toFixed(2)}
                                    </Typography>

                                    <IconButton
                                        aria-label={`Remove ${item.title}`}
                                        onClick={() =>
                                            removeItemFromCart(item)
                                        }>
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </CardContent>
                            </Card>
                        ))}

                        <Box
                            className="cart-btns-container"
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end",
                                gap: 1,
                                mt: 2,
                            }}>
                            <Typography variant="h6">
                                Total: ${cartTotal.toFixed(2)}
                            </Typography>

                            <Box sx={{ display: "flex", gap: 1 }}>
                                <Button
                                    variant="outlined"
                                    onClick={clearCart}
                                    className="cart-clear-btn">
                                    Clear cart
                                </Button>

                                <Button
                                    className="cart-proceed-btn"
                                    variant="contained"
                                    onClick={() => {
                                        navigateToPage("/order");
                                    }}>
                                    Proceed to checkout
                                </Button>
                            </Box>
                        </Box>
                    </Container>
                </Grid>
            </Container>
        </article>
    );
};

export default Cart;
