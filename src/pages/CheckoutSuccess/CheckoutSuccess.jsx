// React
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { Link as RouterLink, useSearchParams } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Paper,
    Typography,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

// Context
import { useAuth } from "../../context/Auth/AuthContext";
import { useCart } from "../../context/Cart/CartContext";

const PENDING_STATUSES = ["pending", "in_process", "authorized"];

const CheckoutSuccess = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const provider = searchParams.get("provider");
    const sessionId = searchParams.get("session_id");
    const paymentId =
        searchParams.get("payment_id") ||
        searchParams.get("collection_id");
    const externalReference = searchParams.get("external_reference");
    const pendingParam = searchParams.get("pending") === "1";
    const { user } = useAuth();
    const { clearCart } = useCart();
    const [status, setStatus] = useState("loading");
    const [orderId, setOrderId] = useState("");
    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) {
            return;
        }

        hasRun.current = true;

        const verifyOrder = async () => {
            try {
                if (provider === "mercadopago") {
                    if (!paymentId) {
                        setStatus(pendingParam ? "pending" : "error");
                        return;
                    }

                    const params = new URLSearchParams({
                        payment_id: paymentId,
                    });

                    if (externalReference) {
                        params.set("external_reference", externalReference);
                    }

                    const response = await fetch(
                        `/api/verify-mp-payment?${params.toString()}`
                    );
                    const data = await response.json();

                    if (response.ok && data.paid && data.orderId) {
                        clearCart();
                        setOrderId(data.orderId);
                        setStatus("paid");
                        return;
                    }

                    if (
                        response.ok &&
                        !data.paid &&
                        PENDING_STATUSES.includes(data.status)
                    ) {
                        setStatus("pending");
                        return;
                    }

                    setStatus("error");
                    return;
                }

                if (!sessionId || !user) {
                    setStatus("error");
                    return;
                }

                const response = await fetch(
                    `/api/verify-session?session_id=${encodeURIComponent(
                        sessionId
                    )}`
                );
                const data = await response.json();

                if (
                    !response.ok ||
                    !data.paid ||
                    !data.orderId ||
                    (data.userId && data.userId !== user.uid)
                ) {
                    setStatus("error");
                    return;
                }

                clearCart();
                setOrderId(data.orderId);
                setStatus("paid");
            } catch (error) {
                console.error("checkout-success:", error);
                setStatus("error");
            }
        };

        verifyOrder();
    }, [
        provider,
        sessionId,
        paymentId,
        externalReference,
        pendingParam,
        user,
        clearCart,
    ]);

    return (
        <Container maxWidth="sm">
            <Box sx={{ py: { xs: 5, md: 8 } }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, sm: 5 },
                        textAlign: "center",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 4,
                    }}>
                    {status === "loading" && (
                        <>
                            <CircularProgress color="success" />
                            <Typography sx={{ mt: 2 }}>
                                {t("checkout.verifying")}
                            </Typography>
                        </>
                    )}

                    {status === "paid" && (
                        <>
                            <CheckCircleOutlineIcon
                                color="success"
                                sx={{ fontSize: 64, mb: 2 }}
                            />

                            <Typography
                                variant="h4"
                                component="h1"
                                gutterBottom>
                                {t("checkout.successTitle")}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mb: 3 }}>
                                {t("checkout.successMessage")}
                            </Typography>

                            {orderId && (
                                <Typography
                                    variant="body2"
                                    sx={{ mb: 3 }}>
                                    {t("checkout.orderId", { id: orderId })}
                                </Typography>
                            )}

                            <Button
                                component={RouterLink}
                                to="/"
                                variant="contained">
                                {t("checkout.continueShopping")}
                            </Button>
                        </>
                    )}

                    {status === "pending" && (
                        <>
                            <PendingActionsIcon
                                color="warning"
                                sx={{ fontSize: 64, mb: 2 }}
                            />

                            <Typography
                                variant="h4"
                                component="h1"
                                gutterBottom>
                                {t("checkout.pendingTitle")}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mb: 3 }}>
                                {t("checkout.pendingMessage")}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    gap: 1,
                                    justifyContent: "center",
                                    flexWrap: "wrap",
                                }}>
                                <Button
                                    component={RouterLink}
                                    to="/orders"
                                    variant="contained">
                                    {t("orders.title")}
                                </Button>

                                <Button
                                    component={RouterLink}
                                    to="/cart"
                                    variant="outlined">
                                    {t("checkout.backToCart")}
                                </Button>
                            </Box>
                        </>
                    )}

                    {status === "error" && (
                        <>
                            <ErrorOutlineIcon
                                color="error"
                                sx={{ fontSize: 64, mb: 2 }}
                            />

                            <Typography
                                variant="h4"
                                component="h1"
                                gutterBottom>
                                {t("checkout.notPaid")}
                            </Typography>

                            <Button
                                component={RouterLink}
                                to="/cart"
                                variant="contained">
                                {t("checkout.backToCart")}
                            </Button>
                        </>
                    )}
                </Paper>
            </Box>
        </Container>
    );
};

export default CheckoutSuccess;
