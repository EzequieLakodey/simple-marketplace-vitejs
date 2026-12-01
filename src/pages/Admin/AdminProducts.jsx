// React
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

// Firebase
import { doc, updateDoc } from "firebase/firestore";
import { useQueryClient } from "@tanstack/react-query";

// Material Ui
import {
    Box,
    Button,
    Chip,
    IconButton,
    InputAdornment,
    Paper,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";

// Firebase config
import { db } from "../../utils/firebase/config";

// Hooks
import { useAdminProducts } from "../../utils/hooks/useAdminData";

// Utils
import { formatCategory } from "../../utils/formatCategory";
import { formatCurrency } from "../../utils/formatCurrency";

// Components
import ProductDialog from "./ProductDialog";

const AdminProducts = () => {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const { data: products = [], isLoading } = useAdminProducts();
    const [search, setSearch] = useState("");
    const [dialogProduct, setDialogProduct] = useState(undefined);

    const filteredProducts = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) {
            return products;
        }

        return products.filter((product) =>
            `${product.title} ${product.category}`
                .toLowerCase()
                .includes(term)
        );
    }, [products, search]);

    const toggleVisible = async (product) => {
        await updateDoc(doc(db, "products", product.id), {
            visible: product.visible === false,
        });

        await queryClient.invalidateQueries({
            queryKey: ["admin-products"],
        });
        await queryClient.invalidateQueries({ queryKey: ["products"] });
    };

    if (isLoading) {
        return <Typography>{t("common.loading")}</Typography>;
    }

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 4,
                overflow: "hidden",
            }}>
            <Box
                sx={{
                    p: 2,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    justifyContent: "space-between",
                    alignItems: "center",
                }}>
                <TextField
                    size="small"
                    placeholder={t("admin.products.search")}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" />
                            </InputAdornment>
                        ),
                    }}
                />

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setDialogProduct(null)}>
                    {t("admin.products.add")}
                </Button>
            </Box>

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>{t("admin.products.title")}</TableCell>
                            <TableCell>{t("admin.products.category")}</TableCell>
                            <TableCell align="right">
                                {t("admin.products.price")}
                            </TableCell>
                            <TableCell align="right">
                                {t("admin.products.tax")}
                            </TableCell>
                            <TableCell align="right">
                                {t("admin.products.stock")}
                            </TableCell>
                            <TableCell align="center">
                                {t("admin.products.visible")}
                            </TableCell>
                            <TableCell align="right">
                                {t("admin.products.actions")}
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredProducts.map((product) => {
                            const stock = Number(product.stock) || 0;

                            return (
                                <TableRow
                                    key={product.id}
                                    hover>
                                    <TableCell>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                            }}>
                                            {product.title}
                                            {product.visible === false && (
                                                <Chip
                                                    size="small"
                                                    label={t(
                                                        "admin.products.hidden"
                                                    )}
                                                />
                                            )}
                                        </Box>
                                    </TableCell>

                                    <TableCell>
                                        {formatCategory(product.category || "")}
                                    </TableCell>

                                    <TableCell align="right">
                                        {formatCurrency(
                                            product.price,
                                            i18n.language
                                        )}
                                    </TableCell>

                                    <TableCell align="right">
                                        {Number(product.taxRate ?? 21)}%
                                    </TableCell>

                                    <TableCell align="right">
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "flex-end",
                                                gap: 1,
                                            }}>
                                            {stock < 10 ? (
                                                <Chip
                                                    size="small"
                                                    color="warning"
                                                    label={stock}
                                                />
                                            ) : (
                                                stock
                                            )}
                                        </Box>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Switch
                                            size="small"
                                            checked={
                                                product.visible !== false
                                            }
                                            onChange={() =>
                                                toggleVisible(product)
                                            }
                                            inputProps={{
                                                "aria-label": product.title,
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell align="right">
                                        <Tooltip
                                            title={t("admin.products.edit")}>
                                            <IconButton
                                                size="small"
                                                aria-label={t(
                                                    "admin.products.edit"
                                                )}
                                                onClick={() =>
                                                    setDialogProduct(product)
                                                }>
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {filteredProducts.length === 0 && (
                <Box sx={{ p: 4, textAlign: "center" }}>
                    <Typography color="text.secondary">
                        {t("admin.products.empty")}
                    </Typography>
                </Box>
            )}

            <ProductDialog
                open={dialogProduct !== undefined}
                product={dialogProduct}
                onClose={() => setDialogProduct(undefined)}
            />
        </Paper>
    );
};

export default AdminProducts;
