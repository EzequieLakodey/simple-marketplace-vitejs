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

// Firebase
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../utils/firebase/config";

// Context
import { useAuth } from "../../context/Auth/AuthContext";
import { useCart } from "../../context/Cart/CartContext";

const CheckoutSuccess = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get("session_id");
    const { user } = useAuth();
    const { cart, cartTotal, clearCart } = useCart();
    const [status, setStatus] = useState("loading");
    const [orderId, setOrderId] = useState("");
    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) {
            return;
        }

        hasRun.current = true;

        const verifyAndStore = async () => {
            if (!sessionId || !user) {
                setStatus("error");
                return;
            }

            try {
                const response = await fetch(
                    `/api/verify-session?session_id=${encodeURIComponent(
                        sessionId
                    )}`
                );
                const data = await response.json();

                if (
                    !response.ok ||
                    !data.paid ||
                    (data.userId && data.userId !== user.uid)
                ) {
                    setStatus("error");
                    return;
                }

                const processedKey = `processed-order-${sessionId}`;
                const existingOrderId =
                    sessionStorage.getItem(processedKey);

                if (existingOrderId) {
                    setOrderId(existingOrderId);
                    setStatus("paid");
                    return;
                }

                const pending = JSON.parse(
                    sessionStorage.getItem("pendingOrder") || "null"
                );
                const items = pending?.items?.length
                    ? pending.items
                    : cart;
                const total = pending?.total || cartTotal;
                const customer = pending?.customer || {
                    email: data.customerEmail,
                };

                const orderRef = await addDoc(collection(db, "orders"), {
                    userId: user.uid,
                    items,
                    total,
                    customer,
                    stripeSessionId: sessionId,
                    status: "paid",
                    createdAt: serverTimestamp(),
                });

                sessionStorage.setItem(processedKey, orderRef.id);
                sessionStorage.removeItem("pendingOrder");
                clearCart();

                setOrderId(orderRef.id);
                setStatus("paid");
            } catch (error) {
                console.error("checkout-success:", error);
                setStatus("error");
            }
        };

        verifyAndStore();
    }, [sessionId, user, cart, cartTotal, clearCart]);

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
