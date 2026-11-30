// Router Dom
import { useNavigate } from "react-router-dom";

// Material Ui
import {
    Button,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

// Context
import { useCart } from "../../context/Cart/CartContext";

// PropTypes
import PropTypes from "prop-types";

/* Imports */

const Item = ({ producto }) => {
    const navigateToPage = useNavigate();
    const { AddItemsToCart } = useCart();
    const { id, title, price, image, rating } = producto;

    const handleAddToCart = (event) => {
        event.stopPropagation();
        AddItemsToCart(producto, 1);
    };

    return (
        <Grid
            className="items-card-container"
            xs={12}
            sm={4}
            xl={3}>
            <Card
                onClick={() => navigateToPage(`/item/${id}`)}
                className="card-item"
                sx={{ m: 0, p: 0 }}>
                <Grid
                    container
                    direction={"column"}
                    className="card-content-container">
                    <CardActionArea className="item-action-area">
                        <CardContent
                            className="item-card-img"
                            sx={{ m: 0, p: 0 }}>
                            <CardMedia
                                component="img"
                                image={image}
                                alt={title}
                                loading="lazy"
                                decoding="async"
                                sx={{
                                    width: "100%",
                                    height: 208,
                                    objectFit: "contain",
                                    p: 1,
                                }}
                                onError={(event) => {
                                    event.currentTarget.onerror = null;
                                    event.currentTarget.src =
                                        "/products/placeholder.svg";
                                }}
                            />
                        </CardContent>

                        <CardContent sx={{ m: 0, p: 0 }}>
                            <Typography
                                className="card-item-title"
                                variant="inherit"
                                component="h4">
                                {title}
                            </Typography>

                            <Typography
                                className="card-item-rating"
                                variant="inherit"
                                component="p">
                                {typeof rating === "number"
                                    ? `★ ${rating.toFixed(1)}`
                                    : "No rating"}
                            </Typography>

                            <Typography
                                className="card-item-price"
                                variant="inherit"
                                component="h4">
                                {"$" + price}
                            </Typography>
                        </CardContent>
                    </CardActionArea>

                    <Button
                        variant="contained"
                        color="secondary"
                        sx={{ height: "2rem" }}
                        fullWidth
                        onClick={handleAddToCart}>
                        Add to cart
                    </Button>
                </Grid>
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
        rating: PropTypes.number,
    }).isRequired,
};

export default Item;
