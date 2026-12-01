// React
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

// Hooks
import { useMyOrders } from "../../utils/hooks/useMyOrders";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDateTime } from "../../utils/formatDate";

const statusColor = (status) => (status === "completed" ? "success" : "warning");

const OrdersPage = () => {
    const { t, i18n } = useTranslation();
    const { data: orders = [], isLoading } = useMyOrders();
    const [selectedOrder, setSelectedOrder] = useState(null);

    if (isLoading) {
        return (
            <Box sx={{ display: "grid", placeItems: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box component="main">
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom>
                    {t("orders.title")}
                </Typography>

                {orders.length === 0 ? (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 6,
                            textAlign: "center",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 4,
                        }}>
                        <ReceiptLongOutlinedIcon
                            sx={{
                                fontSize: 56,
                                color: "text.secondary",
                                mb: 2,
                            }}
                        />

                        <Typography
                            variant="h5"
                            gutterBottom>
                            {t("orders.empty")}
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 3 }}>
                            {t("orders.emptyHint")}
                        </Typography>

                        <Button
                            component={RouterLink}
                            to="/"
                            variant="contained">
                            {t("orders.browse")}
                        </Button>
                    </Paper>
                ) : (
                    <Paper
                        elevation={0}
                        sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 4,
                            overflow: "hidden",
                        }}>
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>
                                            {t("orders.order")}
                                        </TableCell>
                                        <TableCell>
                                            {t("orders.date")}
                                        </TableCell>
                                        <TableCell align="center">
                                            {t("orders.items")}
                                        </TableCell>
                                        <TableCell align="right">
                                            {t("orders.total")}
                                        </TableCell>
                                        <TableCell>
                                            {t("orders.status")}
                                        </TableCell>
                                        <TableCell align="right">
                                            {t("orders.details")}
                                        </TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {orders.map((order) => {
                                        const status =
                                            order.status || "paid";

                                        return (
                                            <TableRow
                                                key={order.id}
                                                hover>
                                                <TableCell>
                                                    #{order.id.slice(0, 8)}
                                                </TableCell>

                                                <TableCell>
                                                    {formatDateTime(
                                                        order.createdAt,
                                                        i18n.language
                                                    )}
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
                                                        color={statusColor(
                                                            status
                                                        )}
                                                        label={t(
                                                            status ===
                                                                "completed"
                                                                ? "orders.completed"
                                                                : "orders.paid"
                                                        )}
                                                    />
                                                </TableCell>

                                                <TableCell align="right">
                                                    <Button
                                                        size="small"
                                                        onClick={() =>
                                                            setSelectedOrder(
                                                                order
                                                            )
                                                        }>
                                                        {t("orders.details")}
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                )}
            </Container>

            <Dialog
                open={Boolean(selectedOrder)}
                onClose={() => setSelectedOrder(null)}
                fullWidth
                maxWidth="sm">
                <DialogTitle>{t("orders.orderDetails")}</DialogTitle>

                {selectedOrder && (
                    <>
                        <DialogContent>
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                #{selectedOrder.id}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary">
                                {formatDateTime(
                                    selectedOrder.createdAt,
                                    i18n.language
                                )}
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
                                    {t("orders.subtotal")}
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
                                    {t("orders.taxes")}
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
                                    {t("orders.total")}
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
                                {t("orders.close")}
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </Box>
    );
};

export default OrdersPage;
