// React
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    Drawer,
    Pagination,
    Paper,
    Typography,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import TuneIcon from "@mui/icons-material/Tune";

// Components
import FilterPanel from "./FilterPanel";
import ItemsList from "../ItemsList/ItemsList";

// Data Hook
import { useProducts } from "../../utils/hooks/useProducts";

// Config
import {
    CATEGORY_FAMILIES,
    getCategoryFamily,
} from "../../config/categoryFamilies";

const PAGE_SIZE = 12;

const normalize = (value) =>
    value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

const Catalog = () => {
    const { t } = useTranslation();
    const { categoryId } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { data = [], isLoading, isError, error } = useProducts();
    const [drawerOpen, setDrawerOpen] = useState(false);

    const query = searchParams.get("q") || "";
    const requestedPage = Number(searchParams.get("page")) || 1;

    const selectedCategories = useMemo(() => {
        const raw = searchParams.get("categories");
        const list = raw
            ? raw
                .split(",")
                .map((category) => category.trim())
                .filter(Boolean)
            : [];

        if (list.length > 0) {
            return [...new Set(list)];
        }

        return categoryId ? [categoryId] : [];
    }, [searchParams, categoryId]);

    const searchFiltered = useMemo(() => {
        const term = normalize(query.trim());

        if (!term) {
            return data;
        }

        return data.filter((product) =>
            normalize(
                `${product.title} ${product.description} ${product.category}`
            ).includes(term)
        );
    }, [data, query]);

    const counts = useMemo(() => {
        const result = {};

        searchFiltered.forEach((product) => {
            result[product.category] = (result[product.category] || 0) + 1;
        });

        return result;
    }, [searchFiltered]);

    const groups = useMemo(() => {
        const grouped = {};

        data.forEach((product) => {
            const family = getCategoryFamily(product.category);
            grouped[family] = grouped[family] || [];
            grouped[family].push(product.category);
        });

        const familyOrder = [
            ...CATEGORY_FAMILIES.map((family) => family.key),
            "other",
        ];

        return familyOrder
            .filter((key) => grouped[key]?.length)
            .map((key) => ({
                key,
                categories: [...new Set(grouped[key])].sort(),
            }));
    }, [data]);

    const filteredProducts = useMemo(() => {
        if (selectedCategories.length === 0) {
            return searchFiltered;
        }

        return searchFiltered.filter((product) =>
            selectedCategories.includes(product.category)
        );
    }, [searchFiltered, selectedCategories]);

    const pageCount = Math.max(
        1,
        Math.ceil(filteredProducts.length / PAGE_SIZE)
    );
    const page = Math.min(Math.max(requestedPage, 1), pageCount);
    const visibleProducts = filteredProducts.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    const updateParams = (mutate) => {
        const nextParams = new URLSearchParams(searchParams);
        mutate(nextParams);
        setSearchParams(nextParams);
    };

    const toggleCategory = (category) => {
        const nextParams = new URLSearchParams(searchParams);
        const nextList = selectedCategories.includes(category)
            ? selectedCategories.filter((item) => item !== category)
            : [...selectedCategories, category];

        if (nextList.length > 0) {
            nextParams.set("categories", nextList.join(","));
        } else {
            nextParams.delete("categories");
        }

        nextParams.delete("page");

        navigate({
            pathname: "/",
            search: nextParams.toString() ? `?${nextParams.toString()}` : "",
        });
    };

    const clearFilters = () => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("categories");
        nextParams.delete("page");

        navigate({
            pathname: "/",
            search: nextParams.toString() ? `?${nextParams.toString()}` : "",
        });
    };

    const handlePageChange = (_event, value) => {
        updateParams((nextParams) => {
            if (value <= 1) {
                nextParams.delete("page");
            } else {
                nextParams.set("page", String(value));
            }
        });
    };

    const filterPanelProps = {
        groups,
        counts,
        selectedCategories,
        onToggle: toggleCategory,
        onClear: clearFilters,
        isLoading,
    };

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    gap: 2,
                    mb: 4,
                }}>
                <Box>
                    <Typography
                        variant="h2"
                        component="h2">
                        {t("home.shopTitle")}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 0.5 }}>
                        {t("home.shopSubtitle")}
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<TuneIcon />}
                    onClick={() => setDrawerOpen(true)}
                    sx={{ display: { xs: "inline-flex", md: "none" } }}>
                    {selectedCategories.length > 0
                        ? `${t("filters.button")} (${selectedCategories.length})`
                        : t("filters.button")}
                </Button>
            </Box>

            <Grid
                container
                spacing={4}>
                <Grid
                    xs={12}
                    md={3}
                    sx={{ display: { xs: "none", md: "block" } }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 4,
                            position: "sticky",
                            top: 96,
                            maxHeight: "calc(100vh - 120px)",
                            overflowY: "auto",
                        }}>
                        <FilterPanel {...filterPanelProps} />
                    </Paper>
                </Grid>

                <Grid
                    xs={12}
                    md={9}>
                    {isError ? (
                        <Box sx={{ py: 6, textAlign: "center" }}>
                            <Typography variant="h6">
                                {t("products.loadError")}
                            </Typography>
                            <Typography color="text.secondary">
                                {error?.message}
                            </Typography>
                        </Box>
                    ) : (
                        <>
                            <ItemsList
                                data={visibleProducts}
                                isLoading={isLoading}
                            />

                            {!isLoading &&
                                filteredProducts.length === 0 && (
                                <Box
                                    sx={{
                                        py: 6,
                                        textAlign: "center",
                                    }}>
                                    <Typography variant="h6">
                                        {t("products.empty")}
                                    </Typography>
                                    <Typography color="text.secondary">
                                        {t("products.emptyHint")}
                                    </Typography>
                                    <Button
                                        sx={{ mt: 2 }}
                                        onClick={clearFilters}>
                                        {t("filters.clear")}
                                    </Button>
                                </Box>
                            )}

                            {!isLoading &&
                                filteredProducts.length > 0 && (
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
                        </>
                    )}
                </Grid>
            </Grid>

            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}>
                <Box
                    sx={{ width: 300, p: 2.5 }}
                    role="presentation">
                    <FilterPanel {...filterPanelProps} />

                    <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 2 }}
                        onClick={() => setDrawerOpen(false)}>
                        {t("filters.showResults")}
                    </Button>
                </Box>
            </Drawer>
        </Box>
    );
};

export default Catalog;
