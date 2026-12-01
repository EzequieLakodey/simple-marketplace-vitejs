// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { Link as RouterLink } from "react-router-dom";

// Context
import { useAuth } from "../../context/Auth/AuthContext";
import { useCart } from "../../context/Cart/CartContext";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";

// Material ui
import {
    Alert,
    Box,
    Button,
    CardMedia,
    CircularProgress,
    Divider,
    Grid,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

// Formik
import { Formik } from "formik";

// Yup
import * as yup from "yup";

/* Imports */

const OrderCreator = () => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const { cart, cartSubtotal, cartTax, cartTotal } = useCart();
    const [error, setError] = useState("");

    const formatPrice = (value) => formatCurrency(value, i18n.language);

    const checkoutSchema = yup.object().shape({
        name: yup
            .string()
            .min(2, t("validation.min", { field: t("checkout.name"), min: 2 }))
            .required(t("validation.required", { field: t("checkout.name") })),
        lastName: yup
            .string()
            .min(
                2,
                t("validation.min", { field: t("checkout.lastName"), min: 2 })
            )
            .required(
                t("validation.required", { field: t("checkout.lastName") })
            ),
        email: yup
            .string()
            .email(t("validation.email"))
            .required(t("validation.required", { field: t("checkout.email") })),
        city: yup
            .string()
            .required(t("validation.required", { field: t("checkout.city") })),
        postalCode: yup
            .string()
            .required(
                t("validation.required", { field: t("checkout.postalCode") })
            ),
    });

    if (cart.length === 0) {
        return (
            <Box sx={{ py: 8, textAlign: "center" }}>
                <Typography
                    variant="h5"
                    component="h1"
                    gutterBottom>
                    {t("checkout.empty")}
                </Typography>

                <Button
                    component={RouterLink}
                    to="/"
                    variant="contained">
                    {t("cart.browse")}
                </Button>
            </Box>
        );
    }

    const handleSubmit = async (values, { setSubmitting }) => {
        setError("");

        try {
            const response = await fetch("/api/create-mp-preference", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: cart.map((item) => ({
                        id: item.id,
                        quantity: item.count,
                    })),
                    customer: values,
                    userId: user?.uid,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.init_point) {
                throw new Error(data.error || "Checkout failed");
            }

            window.location.assign(data.init_point);
        } catch (checkoutError) {
            setError(
                checkoutError.message === "Checkout failed"
                    ? t("checkout.error")
                    : checkoutError.message
            );
            setSubmitting(false);
        }
    };

    return (
        <Grid
            container
            spacing={4}>
            <Grid
                xs={12}
                md={7}>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, sm: 4 },
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 4,
                    }}>
                    <Typography
                        variant="h4"
                        component="h1"
                        gutterBottom>
                        {t("checkout.title")}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {t("checkout.subtitle")}
                    </Typography>

                    {error && (
                        <Alert
                            severity="error"
                            sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Formik
                        initialValues={{
                            name: "",
                            lastName: "",
                            email: user?.email || "",
                            city: "",
                            postalCode: "",
                        }}
                        validationSchema={checkoutSchema}
                        onSubmit={handleSubmit}>
                        {({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            isSubmitting,
                        }) => (
                            <Box
                                component="form"
                                onSubmit={handleSubmit}
                                noValidate
                                sx={{
                                    display: "grid",
                                    gap: 2,
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        sm: "1fr 1fr",
                                    },
                                }}>
                                <TextField
                                    name="name"
                                    label={t("checkout.name")}
                                    value={values.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.name && Boolean(errors.name)
                                    }
                                    helperText={touched.name && errors.name}
                                />

                                <TextField
                                    name="lastName"
                                    label={t("checkout.lastName")}
                                    value={values.lastName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.lastName &&
                                        Boolean(errors.lastName)
                                    }
                                    helperText={
                                        touched.lastName && errors.lastName
                                    }
                                />

                                <TextField
                                    name="email"
                                    label={t("checkout.email")}
                                    type="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.email && Boolean(errors.email)
                                    }
                                    helperText={touched.email && errors.email}
                                    sx={{ gridColumn: { sm: "1 / -1" } }}
                                />

                                <TextField
                                    name="city"
                                    label={t("checkout.city")}
                                    value={values.city}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.city && Boolean(errors.city)
                                    }
                                    helperText={touched.city && errors.city}
                                />

                                <TextField
                                    name="postalCode"
                                    label={t("checkout.postalCode")}
                                    value={values.postalCode}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.postalCode &&
                                        Boolean(errors.postalCode)
                                    }
                                    helperText={
                                        touched.postalCode && errors.postalCode
                                    }
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    disabled={isSubmitting}
                                    startIcon={
                                        isSubmitting ? (
                                            <CircularProgress
                                                size={18}
                                                color="inherit"
                                            />
                                        ) : (
                                            <LockOutlinedIcon />
                                        )
                                    }
                                    sx={{ gridColumn: { sm: "1 / -1" } }}>
                                    {isSubmitting
                                        ? t("checkout.processing")
                                        : t("checkout.payMercadoPago")}
                                </Button>

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ gridColumn: { sm: "1 / -1" } }}>
                                    {t("checkout.mpNote")}
                                </Typography>
                            </Box>
                        )}
                    </Formik>
                </Paper>
            </Grid>

            <Grid
                xs={12}
                md={5}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 4,
                    }}>
                    <Typography
                        variant="h6"
                        gutterBottom>
                        {t("checkout.summary")}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                        }}>
                        {cart.map((item) => (
                            <Box
                                key={item.id}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                }}>
                                <Box
                                    sx={{
                                        width: 56,
                                        height: 56,
                                        bgcolor: (theme) =>
                                            theme.palette.imageSurface,
                                        borderRadius: 2,
                                        p: 0.5,
                                        flexShrink: 0,
                                    }}>
                                    <CardMedia
                                        component="img"
                                        image={item.image}
                                        alt={item.title}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "contain",
                                        }}
                                    />
                                </Box>

                                <Box sx={{ flexGrow: 1 }}>
                                    <Typography
                                        variant="body2"
                                        sx={{ fontWeight: 600 }}>
                                        {item.title}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary">
                                        {item.count} × {formatPrice(item.price)}
                                    </Typography>
                                </Box>

                                <Typography
                                    variant="body2"
                                    sx={{ fontWeight: 600 }}>
                                    {formatPrice(item.price * item.count)}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mb: 1,
                        }}>
                        <Typography color="text.secondary">
                            {t("cart.subtotal")}
                        </Typography>
                        <Typography>
                            {formatPrice(cartSubtotal)}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mb: 1.5,
                        }}>
                        <Typography color="text.secondary">
                            {t("cart.taxes")}
                        </Typography>
                        <Typography>{formatPrice(cartTax)}</Typography>
                    </Box>

                    <Divider sx={{ mb: 1.5 }} />

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}>
                        <Typography sx={{ fontWeight: 600 }}>
                            {t("cart.total")}
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 600 }}>
                            {formatPrice(cartTotal)}
                        </Typography>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default OrderCreator;
