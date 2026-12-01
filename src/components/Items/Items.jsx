import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    IconButton,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// Context
import { useCart } from "../../context/Cart/CartContext";
import { useWishlist } from "../../context/Wishlist/WishlistContext";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";

// PropTypes
import PropTypes from "prop-types";

/* Imports */

const Item = ({ producto }) => {
    const { t, i18n } = useTranslation();
    const navigateToPage = useNavigate();
    const { AddItemsToCart } = useCart();
    const { isWishlisted, toggleWishlist } = useWishlist();
    const { id, title, price, image, category, rating, stock } = producto;
    const wishlisted = isWishlisted(id);

    const handleAddToCart = (event) => {
        event.stopPropagation();
        AddItemsToCart(producto, 1);
    };

    return (
        <Grid
            xs={12}
            sm={6}
            md={4}
            lg={3}>
            <Card
                onClick={() => navigateToPage(`/item/${id}`)}
                sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: "1px solid",
                    borderColor: "divider",
                    cursor: "pointer",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: (theme) =>
                            `0 16px 40px ${theme.palette.shadow}`,
                    },
                }}>
                <Box
                    sx={{
                        position: "relative",
                        bgcolor: (theme) => theme.palette.imageSurface,
                        p: 2,
                    }}>
                    <CardMedia
                        component="img"
                        image={image}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        sx={{
                            width: "100%",
                            height: 200,
                            objectFit: "contain",
                        }}
                        onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src =
                                "/products/placeholder.svg";
                        }}
                    />

                    <IconButton
                        size="small"
                        aria-label={
                            wishlisted
                                ? t("wishlist.remove")
                                : t("wishlist.add")
                        }
                        onClick={(event) => {
                            event.stopPropagation();
                            toggleWishlist(id);
                        }}
                        sx={{
                            position: "absolute",
                            top: 8,
                            left: 8,
                            bgcolor: "background.paper",
                            "&:hover": {
                                bgcolor: "background.paper",
                            },
                        }}>
                        {wishlisted ? (
                            <FavoriteIcon
                                fontSize="small"
                                color="secondary"
                            />
                        ) : (
                            <FavoriteBorderIcon fontSize="small" />
                        )}
                    </IconButton>

                    {typeof stock === "number" && stock <= 0 && (
                        <Chip
                            size="small"
                            color="error"
                            label={t("product.outOfStock")}
                            sx={{ position: "absolute", top: 8, right: 8 }}
                        />
                    )}

                    {typeof stock === "number" &&
                        stock > 0 &&
                        stock < 10 && (
                        <Chip
                            size="small"
                            color="warning"
                            label={t("product.onlyLeft", {
                                count: stock,
                            })}
                            sx={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                            }}
                        />
                    )}
                </Box>

                <CardContent
                    sx={{
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.5,
                    }}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ textTransform: "capitalize" }}>
                        {category}
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        component="h3"
                        sx={{
                            fontWeight: 600,
                            lineHeight: 1.3,
                            minHeight: 48,
                        }}>
                        {title}
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mt: "auto",
                            pt: 1,
                        }}>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 600 }}>
                            {formatCurrency(price, i18n.language)}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary">
                            {typeof rating === "number"
                                ? `★ ${rating.toFixed(1)}`
                                : t("product.noRating")}
                        </Typography>
                    </Box>
                </CardContent>

                <Box sx={{ p: 2, pt: 0 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        color="secondary"
                        disabled={typeof stock === "number" && stock <= 0}
                        onClick={handleAddToCart}>
                        {typeof stock === "number" && stock <= 0
                            ? t("product.outOfStock")
                            : t("product.addToCart")}
                    </Button>
                </Box>
            </Card>
        </Grid>
    );
};

Item.propTypes = {
    producto: PropTypes.shape({
        id: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        image: PropTypes.string.isRequired,
        category: PropTypes.string,
        rating: PropTypes.number,
        stock: PropTypes.number,
    }).isRequired,
};

export default Item;
