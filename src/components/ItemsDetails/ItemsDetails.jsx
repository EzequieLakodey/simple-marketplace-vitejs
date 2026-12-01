import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    CardMedia,
    Chip,
    CircularProgress,
    Container,
    Divider,
    Paper,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// Context
import { useCart } from "../../context/Cart/CartContext";
import { useWishlist } from "../../context/Wishlist/WishlistContext";

// Components
import ItemsCounter from "../ItemsCounter/ItemsCounter";
import ReviewsSection from "../Reviews/ReviewsSection";

// Data Hook
import { useProduct } from "../../utils/hooks/useProduct";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";
import { DEFAULT_TAX_RATE } from "../../utils/tax";

/* Imports */

const ItemsDetails = () => {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const { data: product, isLoading } = useProduct(id);
    const { AddItemsToCart } = useCart();
    const { isWishlisted, toggleWishlist } = useWishlist();
    const navigateToPage = useNavigate();
    const wishlisted = isWishlisted(id);
    const taxRate =
        typeof product?.taxRate === "number"
            ? product.taxRate
            : DEFAULT_TAX_RATE;

    const handleAdd = (count) => {
        AddItemsToCart(product, count);
        navigateToPage("/cart");
    };

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress color="success" />
            </Box>
        );
    }

    if (!product) {
        return (
            <Container>
                <Box sx={{ py: 8, textAlign: "center" }}>
                    <Typography
                        variant="h4"
                        component="h1"
                        gutterBottom>
                        {t("product.notFound")}
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => navigateToPage("/")}>
                        {t("product.backToShop")}
                    </Button>
                </Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg">
            <Grid
                container
                spacing={4}
                sx={{ py: { xs: 4, md: 6 } }}>
                <Grid
                    xs={12}
                    md={6}>
                    <Paper
                        elevation={0}
                        sx={{
                            bgcolor: (theme) => theme.palette.imageSurface,
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 4,
                            p: 3,
                            display: "grid",
                            placeItems: "center",
                            minHeight: 380,
                        }}>
                        <CardMedia
                            component="img"
                            image={product.image}
                            alt={product.title}
                            sx={{
                                width: "100%",
                                maxHeight: 420,
                                objectFit: "contain",
                            }}
                            onError={(event) => {
                                event.currentTarget.onerror = null;
                                event.currentTarget.src =
                                    "/products/placeholder.svg";
                            }}
                        />
                    </Paper>
                </Grid>

                <Grid
                    xs={12}
                    md={6}>
                    <Typography
                        variant="overline"
                        color="secondary.main"
                        sx={{ textTransform: "capitalize", fontWeight: 600 }}>
                        {product.category}
                    </Typography>

                    <Typography
                        variant="h3"
                        component="h1"
                        gutterBottom>
                        {product.title}
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            mb: 2,
                        }}>
                        <Typography
                            variant="h4"
                            color="primary">
                            {formatCurrency(product.price, i18n.language)}
                        </Typography>

                        {typeof product.rating === "number" && (
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                ★ {product.rating.toFixed(1)}
                            </Typography>
                        )}
                    </Box>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                        sx={{ mb: 2 }}>
                        {t("product.taxNote", { rate: taxRate })}
                    </Typography>

                    {typeof product.stock === "number" && (
                        <Box sx={{ mb: 2 }}>
                            <Chip
                                size="small"
                                color={
                                    product.stock <= 0
                                        ? "error"
                                        : product.stock < 10
                                            ? "warning"
                                            : "success"
                                }
                                label={
                                    product.stock <= 0
                                        ? t("product.outOfStock")
                                        : product.stock < 10
                                            ? t("product.onlyLeft", {
                                                count: product.stock,
                                            })
                                            : t("product.inStock", {
                                                count: product.stock,
                                            })
                                }
                            />
                        </Box>
                    )}

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {product.description}
                    </Typography>

                    <ItemsCounter
                        initial={1}
                        maxStock={product.stock}
                        OnAdd={handleAdd}
                    />

                    <Box sx={{ mt: 2 }}>
                        <Button
                            variant="outlined"
                            startIcon={
                                wishlisted ? (
                                    <FavoriteIcon />
                                ) : (
                                    <FavoriteBorderIcon />
                                )
                            }
                            onClick={() => toggleWishlist(product.id)}>
                            {wishlisted
                                ? t("wishlist.remove")
                                : t("wishlist.add")}
                        </Button>
                    </Box>
                </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            <ReviewsSection product={product} />
        </Container>
    );
};

export default ItemsDetails;
