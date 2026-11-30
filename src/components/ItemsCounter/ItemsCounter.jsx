// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// Material Ui
import { Box, Button, IconButton, Typography } from "@mui/material";

// Mui Icons
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

// PropTypes
import PropTypes from "prop-types";

/* Imports */

const ItemsCounter = ({ initial, OnAdd, maxStock }) => {
    const { t } = useTranslation();
    const max = typeof maxStock === "number" ? maxStock : Infinity;
    const outOfStock = max <= 0;
    const [count, setCount] = useState(() =>
        Math.max(1, Math.min(initial, Number.isFinite(max) ? max : initial))
    );

    const remove = () => {
        if (count > 1) {
            setCount(count - 1);
        }
    };

    const add = () => {
        if (count < max) {
            setCount(count + 1);
        }
    };

    if (outOfStock) {
        return (
            <Button
                variant="contained"
                size="large"
                disabled>
                {t("product.outOfStock")}
            </Button>
        );
    }

    return (
        <Box
            sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 2,
            }}>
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
                    aria-label="decrease quantity"
                    disabled={count <= 1}
                    onClick={remove}>
                    <RemoveIcon fontSize="small" />
                </IconButton>

                <Typography
                    component="span"
                    sx={{ minWidth: 32, textAlign: "center", fontWeight: 600 }}>
                    {count}
                </Typography>

                <IconButton
                    aria-label="increase quantity"
                    disabled={count >= max}
                    onClick={add}>
                    <AddIcon fontSize="small" />
                </IconButton>
            </Box>

            <Button
                variant="contained"
                color="secondary"
                size="large"
                onClick={() => OnAdd(count)}>
                {t("product.addToCart")}
            </Button>
        </Box>
    );
};

ItemsCounter.propTypes = {
    initial: PropTypes.number.isRequired,
    OnAdd: PropTypes.func.isRequired,
    maxStock: PropTypes.number,
};

export default ItemsCounter;
