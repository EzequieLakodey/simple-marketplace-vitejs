// React Router Dom
import { useNavigate, useParams } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    CardMedia,
    CircularProgress,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

// Context
import { useCart } from "../../context/Cart/CartContext";

// Components
import ItemsCounter from "../ItemsCounter/ItemsCounter";

// Data Hook
import { useProduct } from "../../utils/hooks/useProduct";

/* Imports */

const ItemsDetails = () => {
    const { id } = useParams();
    const { data: product, isLoading } = useProduct(id);
    const { AddItemsToCart } = useCart();
    const navigateToPage = useNavigate();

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
            <Box sx={{ py: 8, textAlign: "center" }}>
                <Typography
                    variant="h5"
                    component="h1"
                    gutterBottom>
                    Product not found
                </Typography>

                <Button
                    variant="contained"
                    onClick={() => navigateToPage("/")}>
                    Back to shop
                </Button>
            </Box>
        );
    }

    return (
        <Grid
            container
            spacing={4}
            sx={{ justifyContent: "center", py: 4 }}>
            <Grid
                xs={12}
                md={5}>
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
            </Grid>

            <Grid
                xs={12}
                md={6}>
                <Typography
                    variant="overline"
                    color="text.secondary">
                    {product.category}
                </Typography>

                <Typography
                    variant="h4"
                    component="h1"
                    gutterBottom>
                    {product.title}
                </Typography>

                <Typography
                    variant="h5"
                    color="primary"
                    gutterBottom>
                    ${product.price}
                </Typography>

                {typeof product.rating === "number" && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom>
                        ★ {product.rating.toFixed(1)}
                    </Typography>
                )}

                <Typography
                    variant="body1"
                    color="text.secondary"
                    paragraph>
                    {product.description}
                </Typography>

                <ItemsCounter
                    initial={1}
                    OnAdd={handleAdd}
                />
            </Grid>
        </Grid>
    );
};

export default ItemsDetails;
