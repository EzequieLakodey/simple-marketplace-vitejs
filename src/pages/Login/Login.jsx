// React
import { useState } from "react";

// React Router Dom
import { useLocation, useNavigate, Link as RouterLink } from "react-router-dom";

// Material Ui
import {
    Alert,
    Box,
    Button,
    Container,
    TextField,
    Typography,
} from "@mui/material";

// Formik
import { Formik } from "formik";

// Yup
import * as yup from "yup";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

const loginSchema = yup.object().shape({
    email: yup
        .string()
        .email("Enter a valid email address")
        .required("Email is required"),
    password: yup.string().required("Password is required"),
});

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [error, setError] = useState("");

    const from = location.state?.from?.pathname || "/";

    const handleSubmit = async (values, { setSubmitting }) => {
        setError("");

        try {
            await login(values.email, values.password);
            navigate(from, { replace: true });
        } catch (loginError) {
            setError("Invalid email or password.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box
                component="section"
                sx={{ mt: 6 }}>
                <Typography
                    variant="h4"
                    component="h1"
                    gutterBottom>
                    Sign in
                </Typography>

                {error && (
                    <Alert
                        severity="error"
                        sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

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
                                label="Email"
                                type="email"
                                value={values.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.email && Boolean(errors.email)}
                                helperText={touched.email && errors.email}
                                fullWidth
                            />

                            <TextField
                                name="password"
                                label="Password"
                                type="password"
                                value={values.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={
                                    touched.password && Boolean(errors.password)
                                }
                                helperText={
                                    touched.password && errors.password
                                }
                                fullWidth
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                disabled={isSubmitting}>
                                Sign in
                            </Button>

                            <Button
                                component={RouterLink}
                                to="/register"
                                variant="text">
                                Create an account
                            </Button>
                        </Box>
                    )}
                </Formik>
            </Box>
        </Container>
    );
};

export default Login;
