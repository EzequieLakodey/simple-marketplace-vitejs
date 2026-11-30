// React
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { useParams, useSearchParams } from "react-router-dom";

// Material Ui
import { Box, Pagination, Typography } from "@mui/material";

// Components
import ItemsList from "../ItemsList/ItemsList";

// Data Hook
import { useProducts } from "../../utils/hooks/useProducts";

const PAGE_SIZE = 12;

const normalize = (value) =>
    value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

const ItemsListContainer = () => {
    const { t } = useTranslation();
    const { categoryId } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const { data = [], isLoading, isError, error } = useProducts();

    const query = searchParams.get("q") || "";
    const requestedPage = Number(searchParams.get("page")) || 1;

    const filteredProducts = useMemo(() => {
        const term = normalize(query.trim());

        return data.filter((product) => {
            const matchesCategory =
                !categoryId || product.category === categoryId;
            const searchable = normalize(
                `${product.title} ${product.description} ${product.category}`
            );
            const matchesSearch = !term || searchable.includes(term);

            return matchesCategory && matchesSearch;
        });
    }, [data, categoryId, query]);

    const pageCount = Math.max(
        1,
        Math.ceil(filteredProducts.length / PAGE_SIZE)
    );
    const page = Math.min(Math.max(requestedPage, 1), pageCount);
    const visibleProducts = filteredProducts.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    const handlePageChange = (_event, value) => {
        const nextParams = new URLSearchParams(searchParams);

        if (value <= 1) {
            nextParams.delete("page");
        } else {
            nextParams.set("page", String(value));
        }

        setSearchParams(nextParams);
    };

    if (isError) {
        return (
            <Box sx={{ py: 6, textAlign: "center" }}>
                <Typography variant="h6">
                    {t("products.loadError")}
                </Typography>
                <Typography color="text.secondary">
                    {error?.message}
                </Typography>
            </Box>
        );
    }

    return (
        <Box>
            <ItemsList
                data={visibleProducts}
                isLoading={isLoading}
            />

            {!isLoading && filteredProducts.length === 0 && (
                <Box sx={{ py: 6, textAlign: "center" }}>
                    <Typography variant="h6">
                        {t("products.empty")}
                    </Typography>
                    <Typography color="text.secondary">
                        {t("products.emptyHint")}
                    </Typography>
                </Box>
            )}

            {!isLoading && filteredProducts.length > 0 && (
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2,
                        mt: 4,
                    }}>
                    <Typography
                        variant="body2"
                        color="text.secondary">
                        {t("home.productsCount", {
                            count: filteredProducts.length,
                        })}
                    </Typography>

                    {pageCount > 1 && (
                        <Pagination
                            count={pageCount}
                            page={page}
                            onChange={handlePageChange}
                            color="primary"
                            shape="rounded"
                        />
                    )}
                </Box>
            )}
        </Box>
    );
};

export default ItemsListContainer;
