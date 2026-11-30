import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

// Material Ui
import { Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// Context
import { useCart } from "../../../../context/Cart/CartContext";

const CartButton = () => {
    const { t } = useTranslation();
    const { cartCount } = useCart();
    const navigate = useNavigate();

    return (
        <Badge
            badgeContent={cartCount}
            color="secondary"
            overlap="circular">
            <IconButton
                aria-label={t("nav.cart")}
                onClick={() => navigate("/cart")}>
                <ShoppingCartIcon sx={{ color: "text.primary" }} />
            </IconButton>
        </Badge>
    );
};

export default CartButton;
