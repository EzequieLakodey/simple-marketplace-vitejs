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
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";

// Firebase config
import { db } from "../../utils/firebase/config";

// Hooks
import { useAdminOrders } from "../../utils/hooks/useAdminData";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDateTime } from "../../utils/formatDate";

const getCustomerName = (order, fallback) => {
    const customer = order.customer || {};
    const name = `${customer.name || ""} ${customer.lastName || ""}`.trim();

    return name || customer.email || fallback;
};

const AdminOrders = () => {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const { data: orders = [], isLoading } = useAdminOrders();
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedOrder, setSelectedOrder] = useState(null);

    const filteredOrders = useMemo(() => {
        if (statusFilter === "all") {
            return orders;
        }

        return orders.filter(
            (order) => (order.status || "paid") === statusFilter
        );
    }, [orders, statusFilter]);

    const markCompleted = async (order) => {
        await updateDoc(doc(db, "orders", order.id), {
            status: "completed",
        });

        await queryClient.invalidateQueries({
            queryKey: ["admin-orders"],
        });

        setSelectedOrder(null);
    };

    const exportCsv = () => {
        const headers = [
            "id",
            "date",
            "customer",
            "email",
            "items",
            "subtotal",
            "tax",
            "total",
            "currency",
            "status",
        ];

        const rows = filteredOrders.map((order) => ({
            id: order.id,
            date: formatDateTime(order.createdAt, i18n.language),
            customer: getCustomerName(
                order,
                t("admin.orders.noCustomer")
            ),
            email: order.customer?.email || "",
            items: (order.items || [])
                .map((item) => `${item.title} x${item.count}`)
                .join(" | "),
            subtotal: (Number(order.subtotal ?? order.total) || 0).toFixed(2),
            tax: (Number(order.tax ?? 0) || 0).toFixed(2),
            total: (Number(order.total) || 0).toFixed(2),
            currency: (order.currency || "usd").toUpperCase(),
            status: order.status || "paid",
        }));

        const csv = [
            headers.join(","),
            ...rows.map((row) =>
                headers
                    .map(
                        (header) =>
                            `"${String(row[header] ?? "").replace(
                                /"/g,
                                "\"\""
                            )}"`
                    )
                    .join(",")
            ),
        ].join("\n");

        const blob = new Blob([`\uFEFF${csv}`], {
            type: "text/csv;charset=utf-8;",
        });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");

        anchor.href = url;
        anchor.download = `orders-${new Date()
            .toISOString()
            .slice(0, 10)}.csv`;
        anchor.click();
        URL.revokeObjectURL(url);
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
                <FormControl
                    size="small"
                    sx={{ minWidth: 180 }}>
                    <InputLabel id="order-status-filter">
                        {t("admin.orders.filter")}
                    </InputLabel>

                    <Select
                        labelId="order-status-filter"
                        label={t("admin.orders.filter")}
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }>
                        <MenuItem value="all">
                            {t("admin.orders.all")}
                        </MenuItem>
                        <MenuItem value="paid">
                            {t("admin.orders.paid")}
                        </MenuItem>
                        <MenuItem value="completed">
                            {t("admin.orders.completed")}
                        </MenuItem>
                    </Select>
                </FormControl>

                <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={exportCsv}
                    disabled={filteredOrders.length === 0}>
                    {t("admin.orders.export")}
                </Button>
            </Box>

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>#</TableCell>
                            <TableCell>
                                {t("admin.orders.customer")}
                            </TableCell>
                            <TableCell align="center">
                                {t("admin.orders.items")}
                            </TableCell>
                            <TableCell align="right">
                                {t("admin.orders.total")}
                            </TableCell>
                            <TableCell>
                                {t("admin.orders.status")}
                            </TableCell>
                            <TableCell>{t("admin.orders.date")}</TableCell>
                            <TableCell align="right">
                                {t("admin.products.actions")}
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredOrders.map((order) => {
                            const status = order.status || "paid";

                            return (
                                <TableRow
                                    key={order.id}
                                    hover>
                                    <TableCell>
                                        {order.id.slice(0, 6)}
                                    </TableCell>

                                    <TableCell>
                                        <Typography variant="body2">
                                            {getCustomerName(
                                                order,
                                                t("admin.orders.noCustomer")
                                            )}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary">
                                            {order.customer?.email}
                                        </Typography>
                                    </TableCell>

                                    <TableCell align="center">
                                        {(order.items || []).length}
                                    </TableCell>

                                    <TableCell align="right">
                                        {formatCurrency(
                                            order.total,
                                            i18n.language,
                                            order.currency || "usd"
                                        )}
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            size="small"
                                            color={
                                                status === "completed"
                                                    ? "success"
                                                    : "warning"
                                            }
                                            label={
                                                status === "completed"
                                                    ? t(
                                                        "admin.orders.completed"
                                                    )
                                                    : t("admin.orders.paid")
                                            }
                                        />
                                    </TableCell>

                                    <TableCell>
                                        {formatDateTime(
                                            order.createdAt,
                                            i18n.language
                                        )}
                                    </TableCell>

                                    <TableCell align="right">
                                        <Button
                                            size="small"
                                            startIcon={<VisibilityIcon />}
                                            onClick={() =>
                                                setSelectedOrder(order)
                                            }>
                                            {t("admin.orders.details")}
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {filteredOrders.length === 0 && (
                <Box sx={{ p: 4, textAlign: "center" }}>
                    <Typography color="text.secondary">
                        {t("admin.orders.empty")}
                    </Typography>
                </Box>
            )}

            <Dialog
                open={Boolean(selectedOrder)}
                onClose={() => setSelectedOrder(null)}
                fullWidth
                maxWidth="sm">
                <DialogTitle>{t("admin.orders.orderDetails")}</DialogTitle>

                {selectedOrder && (
                    <>
                        <DialogContent>
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                #{selectedOrder.id}
                            </Typography>

                            <Typography sx={{ mt: 1, fontWeight: 600 }}>
                                {getCustomerName(
                                    selectedOrder,
                                    t("admin.orders.noCustomer")
                                )}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary">
                                {selectedOrder.customer?.email}
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1,
                                }}>
                                {(selectedOrder.items || []).map(
                                    (item, index) => (
                                        <Box
                                            key={`${item.id}-${index}`}
                                            sx={{
                                                display: "flex",
                                                justifyContent:
                                                    "space-between",
                                                gap: 2,
                                            }}>
                                            <Typography variant="body2">
                                                {item.title} × {item.count}
                                            </Typography>
                                            <Typography variant="body2">
                                                {formatCurrency(
                                                    (Number(item.price) || 0) *
                                                        (Number(item.count) ||
                                                            0),
                                                    i18n.language,
                                                    selectedOrder.currency ||
                                                        "usd"
                                                )}
                                            </Typography>
                                        </Box>
                                    )
                                )}
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 1,
                                }}>
                                <Typography color="text.secondary">
                                    {t("admin.orders.subtotal")}
                                </Typography>
                                <Typography>
                                    {formatCurrency(
                                        selectedOrder.subtotal ??
                                            selectedOrder.total,
                                        i18n.language,
                                        selectedOrder.currency || "usd"
                                    )}
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 1.5,
                                }}>
                                <Typography color="text.secondary">
                                    {t("admin.orders.taxes")}
                                </Typography>
                                <Typography>
                                    {formatCurrency(
                                        selectedOrder.tax ?? 0,
                                        i18n.language,
                                        selectedOrder.currency || "usd"
                                    )}
                                </Typography>
                            </Box>

                            <Divider sx={{ mb: 1.5 }} />

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}>
                                <Typography sx={{ fontWeight: 600 }}>
                                    {t("admin.orders.total")}
                                </Typography>
                                <Typography sx={{ fontWeight: 600 }}>
                                    {formatCurrency(
                                        selectedOrder.total,
                                        i18n.language,
                                        selectedOrder.currency || "usd"
                                    )}
                                </Typography>
                            </Box>
                        </DialogContent>

                        <DialogActions>
                            <Button onClick={() => setSelectedOrder(null)}>
                                {t("admin.orders.close")}
                            </Button>

                            <Button
                                variant="contained"
                                disabled={
                                    (selectedOrder.status || "paid") ===
                                    "completed"
                                }
                                onClick={() =>
                                    markCompleted(selectedOrder)
                                }>
                                {t("admin.orders.markCompleted")}
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </Paper>
    );
};

export default AdminOrders;
