import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import { Box, Button, Container, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// Components
import ItemsList from "../../components/ItemsList/ItemsList";

// Context
import { useWishlist } from "../../context/Wishlist/WishlistContext";

// Hooks
import { useProducts } from "../../utils/hooks/useProducts";

const WishlistPage = () => {
    const { t } = useTranslation();
    const { ids } = useWishlist();
    const { data = [], isLoading } = useProducts();

    const products = data.filter((product) => ids.includes(product.id));

    return (
        <Box component="main">
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom>
                    {t("wishlist.title")}
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mb: 4 }}>
                    {t("wishlist.count", { count: products.length })}
                </Typography>

                {!isLoading && products.length === 0 ? (
                    <Box sx={{ py: 8, textAlign: "center" }}>
                        <FavoriteBorderIcon
                            sx={{
                                fontSize: 56,
                                color: "text.secondary",
                                mb: 2,
                            }}
                        />

                        <Typography
                            variant="h5"
                            gutterBottom>
                            {t("wishlist.empty")}
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 3 }}>
                            {t("wishlist.emptyHint")}
                        </Typography>

                        <Button
                            component={RouterLink}
                            to="/"
                            variant="contained">
                            {t("wishlist.browse")}
                        </Button>
                    </Box>
                ) : (
                    <ItemsList
                        data={products}
                        isLoading={isLoading}
                    />
                )}
            </Container>
        </Box>
    );
};

export default WishlistPage;
