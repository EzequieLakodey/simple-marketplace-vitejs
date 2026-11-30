// React
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

// Material Ui
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    Grid,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";

// Formik
import { Formik } from "formik";

// Yup
import * as yup from "yup";

const Contact = () => {
    const { t } = useTranslation();
    const startedAt = useRef(Date.now());
    const [status, setStatus] = useState("idle");

    const contactSchema = yup.object().shape({
        name: yup
            .string()
            .min(2, t("validation.min", { field: t("contact.name"), min: 2 }))
            .required(t("validation.required", { field: t("contact.name") })),
        email: yup
            .string()
            .email(t("validation.email"))
            .required(t("validation.required", { field: t("contact.email") })),
        subject: yup
            .string()
            .min(
                3,
                t("validation.min", { field: t("contact.subject"), min: 3 })
            )
            .required(t("validation.required", { field: t("contact.subject") })),
        message: yup
            .string()
            .min(
                10,
                t("validation.min", { field: t("contact.message"), min: 10 })
            )
            .max(
                2000,
                t("validation.max", { field: t("contact.message"), max: 2000 })
            )
            .required(t("validation.required", { field: t("contact.message") })),
    });

    const handleSubmit = async (values, { resetForm, setSubmitting }) => {
        setStatus("idle");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...values,
                    elapsedMs: Date.now() - startedAt.current,
                }),
            });

            if (response.status === 429) {
                setStatus("rate-limited");
                return;
            }

            if (!response.ok) {
                setStatus("error");
                return;
            }

            resetForm();
            startedAt.current = Date.now();
            setStatus("sent");
        } catch {
            setStatus("error");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box component="main">
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom>
                    {t("contact.title")}
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mb: 4, maxWidth: 680 }}>
                    {t("contact.subtitle")}
                </Typography>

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
                            {status === "sent" && (
                                <Alert
                                    severity="success"
                                    sx={{ mb: 2 }}>
                                    {t("contact.success")}
                                </Alert>
                            )}

                            {status === "error" && (
                                <Alert
                                    severity="error"
                                    sx={{ mb: 2 }}>
                                    {t("contact.error")}
                                </Alert>
                            )}

                            {status === "rate-limited" && (
                                <Alert
                                    severity="warning"
                                    sx={{ mb: 2 }}>
                                    {t("contact.rateLimited")}
                                </Alert>
                            )}

                            <Formik
                                initialValues={{
                                    name: "",
                                    email: "",
                                    subject: "",
                                    message: "",
                                    website: "",
                                }}
                                validationSchema={contactSchema}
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
                                            label={t("contact.name")}
                                            value={values.name}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={
                                                touched.name &&
                                                Boolean(errors.name)
                                            }
                                            helperText={
                                                touched.name && errors.name
                                            }
                                        />

                                        <TextField
                                            name="email"
                                            label={t("contact.email")}
                                            type="email"
                                            value={values.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={
                                                touched.email &&
                                                Boolean(errors.email)
                                            }
                                            helperText={
                                                touched.email && errors.email
                                            }
                                        />

                                        <TextField
                                            name="subject"
                                            label={t("contact.subject")}
                                            value={values.subject}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={
                                                touched.subject &&
                                                Boolean(errors.subject)
                                            }
                                            helperText={
                                                touched.subject &&
                                                errors.subject
                                            }
                                            sx={{
                                                gridColumn: { sm: "1 / -1" },
                                            }}
                                        />

                                        <TextField
                                            name="message"
                                            label={t("contact.message")}
                                            value={values.message}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={
                                                touched.message &&
                                                Boolean(errors.message)
                                            }
                                            helperText={
                                                touched.message &&
                                                errors.message
                                            }
                                            multiline
                                            minRows={5}
                                            sx={{
                                                gridColumn: { sm: "1 / -1" },
                                            }}
                                        />

                                        <TextField
                                            name="website"
                                            label="Website"
                                            value={values.website}
                                            onChange={handleChange}
                                            tabIndex={-1}
                                            autoComplete="off"
                                            sx={{ display: "none" }}
                                        />

                                        <Box
                                            sx={{
                                                gridColumn: { sm: "1 / -1" },
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 2,
                                                flexWrap: "wrap",
                                            }}>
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
                                                    ) : undefined
                                                }>
                                                {isSubmitting
                                                    ? t("contact.sending")
                                                    : t("contact.send")}
                                            </Button>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary">
                                                {t("contact.privacy")}
                                            </Typography>
                                        </Box>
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
                                p: { xs: 3, sm: 4 },
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 4,
                            }}>
                            <Typography
                                variant="h6"
                                gutterBottom>
                                {t("contact.infoHeading")}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 2,
                                    mt: 2,
                                }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 1.5,
                                        alignItems: "flex-start",
                                    }}>
                                    <PlaceOutlinedIcon
                                        sx={{ color: "text.secondary" }}
                                    />
                                    <Typography
                                        variant="body2"
                                        color="text.secondary">
                                        {t("footer.address")}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 1.5,
                                        alignItems: "center",
                                    }}>
                                    <PhoneOutlinedIcon
                                        sx={{ color: "text.secondary" }}
                                    />
                                    <Typography
                                        variant="body2"
                                        color="text.secondary">
                                        {t("footer.phone")}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 1.5,
                                        alignItems: "center",
                                    }}>
                                    <EmailOutlinedIcon
                                        sx={{ color: "text.secondary" }}
                                    />
                                    <Typography
                                        variant="body2"
                                        color="text.secondary">
                                        {t("footer.email")}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 1.5,
                                        alignItems: "center",
                                    }}>
                                    <ScheduleOutlinedIcon
                                        sx={{ color: "text.secondary" }}
                                    />
                                    <Typography
                                        variant="body2"
                                        color="text.secondary">
                                        {t("footer.hours")}
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Contact;
