// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// Firebase
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { useQueryClient } from "@tanstack/react-query";

// Material Ui
import {
    Alert,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Stack,
    Switch,
    TextField,
} from "@mui/material";

// Formik
import { Formik } from "formik";

// Yup
import * as yup from "yup";

// Firebase config
import { db } from "../../utils/firebase/config";

// PropTypes
import PropTypes from "prop-types";

const ProductDialog = ({ open, product, onClose }) => {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const [error, setError] = useState("");
    const isEdit = Boolean(product?.id);

    const schema = yup.object().shape({
        title: yup
            .string()
            .required(
                t("validation.required", { field: t("admin.products.title") })
            ),
        price: yup
            .number()
            .typeError(
                t("validation.required", { field: t("admin.products.price") })
            )
            .min(0)
            .required(
                t("validation.required", { field: t("admin.products.price") })
            ),
        category: yup
            .string()
            .required(
                t("validation.required", {
                    field: t("admin.products.category"),
                })
            ),
        image: yup
            .string()
            .required(
                t("validation.required", { field: t("admin.products.image") })
            ),
        stock: yup
            .number()
            .typeError(
                t("validation.required", { field: t("admin.products.stock") })
            )
            .min(0)
            .required(
                t("validation.required", { field: t("admin.products.stock") })
            ),
        taxRate: yup
            .number()
            .typeError(
                t("validation.required", { field: t("admin.taxes.rate") })
            )
            .min(0)
            .max(100)
            .required(
                t("validation.required", { field: t("admin.taxes.rate") })
            ),
        description: yup.string(),
        visible: yup.boolean(),
    });

    const initialValues = {
        title: product?.title || "",
        price: product?.price ?? 0,
        category: product?.category || "",
        description: product?.description || "",
        image: product?.image || "",
        stock: product?.stock ?? 0,
        taxRate: product?.taxRate ?? 21,
        visible: product?.visible !== false,
    };

    const handleSubmit = async (values, { setSubmitting }) => {
        setError("");

        const payload = {
            title: values.title.trim(),
            price: Number(values.price),
            category: values.category.trim(),
            description: values.description.trim(),
            image: values.image.trim(),
            stock: Number(values.stock),
            taxRate: Number(values.taxRate),
            visible: Boolean(values.visible),
        };

        try {
            if (isEdit) {
                await updateDoc(doc(db, "products", product.id), payload);
            } else {
                await addDoc(collection(db, "products"), {
                    ...payload,
                    rating: 0,
                });
            }

            await queryClient.invalidateQueries({
                queryKey: ["admin-products"],
            });
            await queryClient.invalidateQueries({ queryKey: ["products"] });
            await queryClient.invalidateQueries({ queryKey: ["product"] });
            onClose();
        } catch {
            setError(t("admin.products.saveError"));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm">
            <DialogTitle>
                {isEdit
                    ? t("admin.products.editTitle")
                    : t("admin.products.createTitle")}
            </DialogTitle>

            <Formik
                initialValues={initialValues}
                validationSchema={schema}
                onSubmit={handleSubmit}
                enableReinitialize>
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting,
                    setFieldValue,
                }) => (
                    <form onSubmit={handleSubmit}>
                        <DialogContent>
                            <Stack
                                spacing={2}
                                sx={{ pt: 1 }}>
                                {error && <Alert severity="error">{error}</Alert>}

                                <TextField
                                    name="title"
                                    label={t("admin.products.title")}
                                    value={values.title}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.title && Boolean(errors.title)
                                    }
                                    helperText={touched.title && errors.title}
                                    fullWidth
                                />

                                <TextField
                                    name="category"
                                    label={t("admin.products.category")}
                                    value={values.category}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.category &&
                                        Boolean(errors.category)
                                    }
                                    helperText={
                                        touched.category && errors.category
                                    }
                                    fullWidth
                                />

                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: {
                                            xs: "column",
                                            sm: "row",
                                        },
                                        gap: 2,
                                    }}>
                                    <TextField
                                        name="price"
                                        label={t("admin.products.price")}
                                        type="number"
                                        value={values.price}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.price &&
                                            Boolean(errors.price)
                                        }
                                        helperText={
                                            touched.price && errors.price
                                        }
                                        inputProps={{
                                            min: 0,
                                            step: "0.01",
                                        }}
                                        fullWidth
                                    />

                                    <TextField
                                        name="stock"
                                        label={t("admin.products.stock")}
                                        type="number"
                                        value={values.stock}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.stock &&
                                            Boolean(errors.stock)
                                        }
                                        helperText={
                                            touched.stock && errors.stock
                                        }
                                        inputProps={{ min: 0, step: 1 }}
                                        fullWidth
                                    />

                                    <TextField
                                        name="taxRate"
                                        label={t("admin.taxes.rate")}
                                        type="number"
                                        value={values.taxRate}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.taxRate &&
                                            Boolean(errors.taxRate)
                                        }
                                        helperText={
                                            touched.taxRate && errors.taxRate
                                        }
                                        inputProps={{
                                            min: 0,
                                            max: 100,
                                            step: "0.5",
                                        }}
                                        fullWidth
                                    />
                                </Box>

                                <TextField
                                    name="image"
                                    label={t("admin.products.image")}
                                    value={values.image}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.image && Boolean(errors.image)
                                    }
                                    helperText={touched.image && errors.image}
                                    fullWidth
                                />

                                {values.image && (
                                    <Box
                                        component="img"
                                        src={values.image}
                                        alt=""
                                        sx={{
                                            width: 96,
                                            height: 96,
                                            objectFit: "contain",
                                            bgcolor: (theme) =>
                                                theme.palette.imageSurface,
                                            borderRadius: 2,
                                            p: 1,
                                        }}
                                    />
                                )}

                                <TextField
                                    name="description"
                                    label={t("admin.products.description")}
                                    value={values.description}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    multiline
                                    minRows={3}
                                    fullWidth
                                />

                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={values.visible}
                                            onChange={(event) =>
                                                setFieldValue(
                                                    "visible",
                                                    event.target.checked
                                                )
                                            }
                                        />
                                    }
                                    label={t("admin.products.visible")}
                                />
                            </Stack>
                        </DialogContent>

                        <DialogActions>
                            <Button onClick={onClose}>
                                {t("admin.products.cancel")}
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                disabled={isSubmitting}>
                                {t("admin.products.save")}
                            </Button>
                        </DialogActions>
                    </form>
                )}
            </Formik>
        </Dialog>
    );
};

ProductDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    product: PropTypes.object,
    onClose: PropTypes.func.isRequired,
};

export default ProductDialog;
