// React
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

// Firebase
import { doc, writeBatch } from "firebase/firestore";
import { useQueryClient } from "@tanstack/react-query";

// Material Ui
import {
    Alert,
    Box,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";

// Firebase config
import { db } from "../../utils/firebase/config";

// Hooks
import { useAdminProducts } from "../../utils/hooks/useAdminData";

// Utils
import { formatCategory } from "../../utils/formatCategory";

const AdminTaxes = () => {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const { data: products = [], isLoading } = useAdminProducts();
    const [draftRates, setDraftRates] = useState({});
    const [status, setStatus] = useState("idle");

    const categories = useMemo(() => {
        const grouped = new Map();

        products.forEach((product) => {
            const category = product.category || "";
            const rate = Number(product.taxRate ?? 21);

            if (!grouped.has(category)) {
                grouped.set(category, {
                    category,
                    count: 0,
                    rates: new Set(),
                });
            }

            const entry = grouped.get(category);
            entry.count += 1;
            entry.rates.add(rate);
        });

        return [...grouped.values()]
            .map((entry) => ({
                category: entry.category,
                count: entry.count,
                rates: [...entry.rates].sort((a, b) => a - b),
            }))
            .sort((a, b) => a.category.localeCompare(b.category));
    }, [products]);

    const getRateValue = (entry) => {
        if (Object.prototype.hasOwnProperty.call(draftRates, entry.category)) {
            return draftRates[entry.category];
        }

        return entry.rates.length === 1 ? entry.rates[0] : 21;
    };

    const applyRate = async (entry) => {
        setStatus("idle");

        try {
            const rate = Number(getRateValue(entry));
            const batch = writeBatch(db);

            products
                .filter((product) => product.category === entry.category)
                .forEach((product) => {
                    batch.update(doc(db, "products", product.id), {
                        taxRate: rate,
                    });
                });

            await batch.commit();

            await queryClient.invalidateQueries({
                queryKey: ["admin-products"],
            });
            await queryClient.invalidateQueries({ queryKey: ["products"] });
            setStatus("applied");
        } catch {
            setStatus("error");
        }
    };

    if (isLoading) {
        return <Typography>{t("common.loading")}</Typography>;
    }

    if (categories.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    textAlign: "center",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 4,
                }}>
                <Typography color="text.secondary">
                    {t("admin.taxes.empty")}
                </Typography>
            </Paper>
        );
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
            <Box sx={{ p: 2.5 }}>
                <Typography
                    variant="h6"
                    gutterBottom>
                    {t("admin.taxes.title")}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary">
                    {t("admin.taxes.note")}
                </Typography>

                {status === "applied" && (
                    <Alert
                        severity="success"
                        sx={{ mt: 2 }}>
                        {t("admin.taxes.applied")}
                    </Alert>
                )}

                {status === "error" && (
                    <Alert
                        severity="error"
                        sx={{ mt: 2 }}>
                        {t("admin.taxes.saveError")}
                    </Alert>
                )}
            </Box>

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>{t("admin.taxes.category")}</TableCell>
                            <TableCell align="center">
                                {t("admin.taxes.products")}
                            </TableCell>
                            <TableCell align="center">
                                {t("admin.taxes.currentRate")}
                            </TableCell>
                            <TableCell align="center">
                                {t("admin.taxes.rate")}
                            </TableCell>
                            <TableCell align="right">
                                {t("admin.products.actions")}
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {categories.map((entry) => {
                            const current =
                                entry.rates.length === 1
                                    ? `${entry.rates[0]}%`
                                    : t("admin.taxes.mixed");

                            return (
                                <TableRow
                                    key={entry.category}
                                    hover>
                                    <TableCell>
                                        {formatCategory(entry.category)}
                                    </TableCell>

                                    <TableCell align="center">
                                        {entry.count}
                                    </TableCell>

                                    <TableCell align="center">
                                        {current}
                                    </TableCell>

                                    <TableCell align="center">
                                        <TextField
                                            size="small"
                                            type="number"
                                            value={getRateValue(entry)}
                                            onChange={(event) =>
                                                setDraftRates(
                                                    (previous) => ({
                                                        ...previous,
                                                        [entry.category]:
                                                            event.target.value,
                                                    })
                                                )
                                            }
                                            inputProps={{
                                                min: 0,
                                                max: 100,
                                                step: "0.5",
                                            }}
                                            sx={{ width: 110 }}
                                        />
                                    </TableCell>

                                    <TableCell align="right">
                                        <Button
                                            size="small"
                                            variant="contained"
                                            onClick={() => applyRate(entry)}>
                                            {t("admin.taxes.apply")}
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default AdminTaxes;
