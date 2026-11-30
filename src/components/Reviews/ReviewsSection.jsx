// React
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Firebase
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useQueryClient } from "@tanstack/react-query";

// Material Ui
import {
    Alert,
    Box,
    Button,
    Divider,
    FormControl,
    InputLabel,
    Link,
    MenuItem,
    Paper,
    Select,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

// Formik
import { Formik } from "formik";

// Yup
import * as yup from "yup";

// Firebase config
import { db } from "../../utils/firebase/config";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

// Hooks
import { useProductReviews } from "../../utils/hooks/useProductReviews";

// Utils
import { formatDateTime } from "../../utils/formatDate";

// PropTypes
import PropTypes from "prop-types";

const Stars = ({ rating }) => (
    <Typography
        component="span"
        sx={{ color: "secondary.main", letterSpacing: 1 }}>
        {"★".repeat(rating)}
        {"☆".repeat(Math.max(0, 5 - rating))}
    </Typography>
);

Stars.propTypes = {
    rating: PropTypes.number.isRequired,
};

const ReviewsSection = ({ product }) => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const { data: reviews = [] } = useProductReviews(product.id);
    const [status, setStatus] = useState("idle");

    const userReview = user
        ? reviews.find((review) => review.userId === user.uid)
        : null;

    const average =
        reviews.length > 0
            ? reviews.reduce(
                (total, review) => total + (Number(review.rating) || 0),
                0
            ) / reviews.length
            : typeof product.rating === "number"
                ? product.rating
                : null;

    const schema = yup.object().shape({
        rating: yup.number().min(1).max(5).required(),
        comment: yup
            .string()
            .min(
                3,
                t("validation.min", { field: t("reviews.comment"), min: 3 })
            )
            .max(500)
            .required(t("validation.required", { field: t("reviews.comment") })),
    });

    const handleSubmit = async (values, { resetForm, setSubmitting }) => {
        setStatus("idle");

        try {
            await addDoc(collection(db, "reviews"), {
                productId: product.id,
                userId: user.uid,
                displayName: user.displayName || user.email || "User",
                rating: Number(values.rating),
                comment: values.comment.trim(),
                createdAt: serverTimestamp(),
            });

            await queryClient.invalidateQueries({
                queryKey: ["reviews", product.id],
            });

            resetForm();
            setStatus("success");
        } catch {
            setStatus("error");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box>
            <Typography
                variant="h4"
                component="h2"
                gutterBottom>
                {t("reviews.title")}
            </Typography>

            {average !== null && (
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                    }}>
                    <Stars rating={Math.round(average)} />
                    <Typography color="text.secondary">
                        {t("reviews.average", {
                            rating: average.toFixed(1),
                        })}
                    </Typography>
                </Box>
            )}

            {reviews.length === 0 && (
                <Typography
                    color="text.secondary"
                    sx={{ mb: 3 }}>
                    {t("reviews.empty")}
                </Typography>
            )}

            <Stack
                spacing={2}
                sx={{ mb: 4 }}>
                {reviews.map((review) => (
                    <Paper
                        key={review.id}
                        elevation={0}
                        sx={{
                            p: 2,
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 3,
                        }}>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                gap: 2,
                                flexWrap: "wrap",
                            }}>
                            <Typography sx={{ fontWeight: 600 }}>
                                {review.displayName}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary">
                                {formatDateTime(
                                    review.createdAt,
                                    i18n.language
                                )}
                            </Typography>
                        </Box>

                        <Stars rating={Number(review.rating) || 0} />

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 1, whiteSpace: "pre-line" }}>
                            {review.comment}
                        </Typography>
                    </Paper>
                ))}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Typography
                variant="h5"
                component="h3"
                gutterBottom>
                {t("reviews.write")}
            </Typography>

            {!user && (
                <Typography color="text.secondary">
                    {t("reviews.loginHint")}{" "}
                    <Link
                        component={RouterLink}
                        to="/login"
                        underline="hover">
                        {t("auth.signIn")}
                    </Link>
                </Typography>
            )}

            {status === "success" && (
                <Alert
                    severity="success"
                    sx={{ mb: 2 }}>
                    {t("reviews.success")}
                </Alert>
            )}

            {status === "error" && (
                <Alert
                    severity="error"
                    sx={{ mb: 2 }}>
                    {t("reviews.error")}
                </Alert>
            )}

            {user && userReview && status !== "success" && (
                <Alert severity="info">{t("reviews.already")}</Alert>
            )}

            {user && !userReview && (
                <>
                    <Formik
                        initialValues={{ rating: 5, comment: "" }}
                        validationSchema={schema}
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
                                    maxWidth: 560,
                                }}>
                                <FormControl fullWidth>
                                    <InputLabel id="review-rating">
                                        {t("reviews.rating")}
                                    </InputLabel>

                                    <Select
                                        labelId="review-rating"
                                        name="rating"
                                        label={t("reviews.rating")}
                                        value={values.rating}
                                        onChange={handleChange}>
                                        {[5, 4, 3, 2, 1].map((value) => (
                                            <MenuItem
                                                key={value}
                                                value={value}>
                                                {value} ★
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                <TextField
                                    name="comment"
                                    label={t("reviews.comment")}
                                    value={values.comment}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.comment &&
                                        Boolean(errors.comment)
                                    }
                                    helperText={
                                        touched.comment && errors.comment
                                    }
                                    multiline
                                    minRows={3}
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={isSubmitting}
                                    sx={{ justifySelf: "start" }}>
                                    {t("reviews.submit")}
                                </Button>
                            </Box>
                        )}
                    </Formik>
                </>
            )}
        </Box>
    );
};

ReviewsSection.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.string.isRequired,
        rating: PropTypes.number,
    }).isRequired,
};

export default ReviewsSection;
