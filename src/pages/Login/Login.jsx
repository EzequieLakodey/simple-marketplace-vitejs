// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";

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

const Login = () => {
    const { t } = useTranslation();
    const { login, loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [error, setError] = useState("");

    const from = location.state?.from?.pathname || "/";

    const loginSchema = yup.object().shape({
        email: yup
            .string()
            .email(t("validation.email"))
            .required(t("validation.required", { field: t("auth.email") })),
        password: yup
            .string()
            .required(t("validation.required", { field: t("auth.password") })),
    });

    const handleSubmit = async (values, { setSubmitting }) => {
        setError("");

        try {
            await login(values.email, values.password);
            navigate(from, { replace: true });
        } catch {
            setError(t("auth.invalidCredentials"));
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogle = async () => {
        setError("");

        try {
            await loginWithGoogle();
            navigate(from, { replace: true });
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
                        {t("auth.signInTitle")}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {t("auth.signInSubtitle")}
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
                        initialValues={{ email: "", password: "" }}
                        validationSchema={loginSchema}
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

                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    disabled={isSubmitting}>
                                    {t("auth.signIn")}
                                </Button>

                                <Button
                                    component={RouterLink}
                                    to="/register"
                                    variant="text">
                                    {t("auth.noAccount")}
                                </Button>
                            </Box>
                        )}
                    </Formik>
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;
