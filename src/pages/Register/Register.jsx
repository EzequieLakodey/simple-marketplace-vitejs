// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { Link as RouterLink, useNavigate } from "react-router-dom";

// Material Ui
import {
    Alert,
    Box,
    Button,
    Container,
    Divider,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

// Formik
import { Formik } from "formik";

// Yup
import * as yup from "yup";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

const Register = () => {
    const { t } = useTranslation();
    const { register, loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const registerSchema = yup.object().shape({
        displayName: yup
            .string()
            .min(2, t("validation.min", { field: t("auth.name"), min: 2 }))
            .max(40, t("validation.max", { field: t("auth.name"), max: 40 }))
            .required(t("validation.required", { field: t("auth.name") })),
        email: yup
            .string()
            .email(t("validation.email"))
            .required(t("validation.required", { field: t("auth.email") })),
        password: yup
            .string()
            .min(8, t("validation.min", { field: t("auth.password"), min: 8 }))
            .required(t("validation.required", { field: t("auth.password") })),
        confirmPassword: yup
            .string()
            .oneOf([yup.ref("password")], t("validation.passwordMatch"))
            .required(
                t("validation.required", { field: t("auth.confirmPassword") })
            ),
    });

    const handleSubmit = async (values, { setSubmitting }) => {
        setError("");

        try {
            await register(values);
            navigate("/", { replace: true });
        } catch {
            setError(t("auth.registerError"));
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogle = async () => {
        setError("");

        try {
            await loginWithGoogle();
            navigate("/", { replace: true });
        } catch {
            setError(t("auth.socialError"));
        }
    };

    return (
        <Container maxWidth="sm">
            <Box sx={{ py: { xs: 5, md: 8 } }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, sm: 5 },
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 4,
                    }}>
                    <Typography
                        variant="h4"
                        component="h1"
                        gutterBottom>
                        {t("auth.registerTitle")}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {t("auth.registerSubtitle")}
                    </Typography>

                    {error && (
                        <Alert
                            severity="error"
                            sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<GoogleIcon />}
                        onClick={handleGoogle}
                        sx={{ mb: 2 }}>
                        {t("auth.continueWithGoogle")}
                    </Button>

                    <Divider sx={{ mb: 2 }}>{t("auth.or")}</Divider>

                    <Formik
                        initialValues={{
                            displayName: "",
                            email: "",
                            password: "",
                            confirmPassword: "",
                        }}
                        validationSchema={registerSchema}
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
                                sx={{ display: "grid", gap: 2 }}>
                                <TextField
                                    name="displayName"
                                    label={t("auth.name")}
                                    value={values.displayName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.displayName &&
                                        Boolean(errors.displayName)
                                    }
                                    helperText={
                                        touched.displayName &&
                                        errors.displayName
                                    }
                                    fullWidth
                                />

                                <TextField
                                    name="email"
                                    label={t("auth.email")}
                                    type="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.email && Boolean(errors.email)
                                    }
                                    helperText={touched.email && errors.email}
                                    fullWidth
                                />

                                <TextField
                                    name="password"
                                    label={t("auth.password")}
                                    type="password"
                                    value={values.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.password &&
                                        Boolean(errors.password)
                                    }
                                    helperText={
                                        touched.password && errors.password
                                    }
                                    fullWidth
                                />

                                <TextField
                                    name="confirmPassword"
                                    label={t("auth.confirmPassword")}
                                    type="password"
                                    value={values.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={
                                        touched.confirmPassword &&
                                        Boolean(errors.confirmPassword)
                                    }
                                    helperText={
                                        touched.confirmPassword &&
                                        errors.confirmPassword
                                    }
                                    fullWidth
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    disabled={isSubmitting}>
                                    {t("auth.createAccount")}
                                </Button>

                                <Button
                                    component={RouterLink}
                                    to="/login"
                                    variant="text">
                                    {t("auth.haveAccount")}
                                </Button>
                            </Box>
                        )}
                    </Formik>
                </Paper>
            </Box>
        </Container>
    );
};

export default Register;
