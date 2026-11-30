// React Router Dom
import { useNavigate } from "react-router-dom";

// Material Ui
import { Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// Context
import { useCart } from "../../../../context/Cart/CartContext";

const CartButton = () => {
    const { cartCount } = useCart();
    const navigate = useNavigate();

    return (
        <Badge
            badgeContent={cartCount}
            color="secondary"
            overlap="circular">
            <IconButton
                aria-label={`Cart with ${cartCount} items`}
                onClick={() => navigate("/cart")}>
                <ShoppingCartIcon
                    sx={{ color: "rgba(255,255,255,0.85)" }}
                    className="cart-icon"
                />
            </IconButton>
        </Badge>
    );
};

export default CartButton;
