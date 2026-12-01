import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

// Material ui
import {
    Box,
    Button,
    CardMedia,
    Container,
    Divider,
    IconButton,
    Paper,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

// Context
import { useCart } from "../../context/Cart/CartContext";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";

/* Imports */

const Cart = () => {
    const { t, i18n } = useTranslation();
    const {
        cart,
        cartCount,
        cartSubtotal,
        cartTax,
        cartTotal,
        incrementItem,
        decrementItem,
        removeItemFromCart,
        clearCart,
    } = useCart();
    const navigateToPage = useNavigate();

    const formatPrice = (value) => formatCurrency(value, i18n.language);

    return (
        <Container
            maxWidth="lg"
            sx={{ py: { xs: 4, md: 6 } }}>
            <Typography
                variant="h3"
                component="h1"
                gutterBottom>
                {t("cart.title")}
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mb: 4 }}>
                {t("cart.itemsCount", { count: cartCount })}
            </Typography>

            <Grid
                container
                spacing={4}>
                <Grid
                    xs={12}
                    md={8}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                        }}>
                        {cart.map((item) => (
                            <Paper
                                key={item.id}
                                elevation={0}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    p: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 3,
                                    flexWrap: { xs: "wrap", sm: "nowrap" },
                                }}>
                                <Box
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        flexShrink: 0,
                                        bgcolor: (theme) =>
                                            theme.palette.imageSurface,
                                        borderRadius: 2,
                                        p: 1,
                                    }}>
                                    <CardMedia
                                        component="img"
                                        image={item.image}
                                        alt={item.title}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "contain",
                                        }}
                                        onError={(event) => {
                                            event.currentTarget.onerror = null;
                                            event.currentTarget.src =
                                                "/products/placeholder.svg";
                                        }}
                                    />
                                </Box>

                                <Box sx={{ flexGrow: 1, minWidth: 160 }}>
                                    <Typography
                                        component="h3"
                                        sx={{ fontWeight: 600 }}>
                                        {item.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary">
                                        {formatPrice(item.price)}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        border: "1px solid",
                                        borderColor: "divider",
                                        borderRadius: 999,
                                        px: 0.5,
                                    }}>
                                    <IconButton
                                        aria-label={t("cart.decrease", {
                                            title: item.title,
                                        })}
                                        size="small"
                                        onClick={() => decrementItem(item.id)}>
                                        <RemoveIcon fontSize="small" />
                                    </IconButton>

                                    <Typography
                                        component="span"
                                        sx={{
                                            minWidth: 28,
                                            textAlign: "center",
                                            fontWeight: 600,
                                        }}>
                                        {item.count}
                                    </Typography>

                                    <IconButton
                                        aria-label={t("cart.increase", {
                                            title: item.title,
                                        })}
                                        size="small"
                                        disabled={
                                            typeof item.stock === "number" &&
                                            item.count >= item.stock
                                        }
                                        onClick={() => incrementItem(item.id)}>
                                        <AddIcon fontSize="small" />
                                    </IconButton>
                                </Box>

                                <Typography
                                    component="span"
                                    sx={{
                                        minWidth: 84,
                                        textAlign: "right",
                                        fontWeight: 600,
                                    }}>
                                    {formatPrice(item.price * item.count)}
                                </Typography>

                                <IconButton
                                    aria-label={t("cart.remove", {
                                        title: item.title,
                                    })}
                                    onClick={() => removeItemFromCart(item)}>
                                    <DeleteIcon fontSize="small" />
                                </IconButton>
                            </Paper>
                        ))}
                    </Box>
                </Grid>

                <Grid
                    xs={12}
                    md={4}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 3,
                            position: { md: "sticky" },
                            top: 96,
                        }}>
                        <Typography
                            variant="h6"
                            gutterBottom>
                            {t("checkout.summary")}
                        </Typography>

                        <Divider sx={{ my: 2 }} />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1,
                            }}>
                            <Typography color="text.secondary">
                                {t("cart.itemsCount", { count: cartCount })}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1,
                            }}>
                            <Typography color="text.secondary">
                                {t("cart.subtotal")}
                            </Typography>
                            <Typography>
                                {formatPrice(cartSubtotal)}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1.5,
                            }}>
                            <Typography color="text.secondary">
                                {t("cart.taxes")}
                            </Typography>
                            <Typography>{formatPrice(cartTax)}</Typography>
                        </Box>

                        <Divider sx={{ mb: 1.5 }} />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 3,
                            }}>
                            <Typography sx={{ fontWeight: 600 }}>
                                {t("cart.total")}
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{ fontWeight: 600 }}>
                                {formatPrice(cartTotal)}
                            </Typography>
                        </Box>

                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            startIcon={<ShoppingBagOutlinedIcon />}
                            onClick={() => navigateToPage("/order")}>
                            {t("cart.checkout")}
                        </Button>

                        <Button
                            fullWidth
                            variant="text"
                            sx={{ mt: 1 }}
                            onClick={clearCart}>
                            {t("cart.clear")}
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Cart;
