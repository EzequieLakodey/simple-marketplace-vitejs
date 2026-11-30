import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

// Material Ui
import { Badge, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// Context
import { useWishlist } from "../../../../context/Wishlist/WishlistContext";

const WishlistButton = () => {
    const { t } = useTranslation();
    const { count } = useWishlist();
    const navigate = useNavigate();

    return (
        <Badge
            badgeContent={count}
            color="secondary"
            overlap="circular">
            <IconButton
                aria-label={t("wishlist.title")}
                onClick={() => navigate("/wishlist")}>
                <FavoriteBorderIcon sx={{ color: "text.primary" }} />
            </IconButton>
        </Badge>
    );
};

export default WishlistButton;
