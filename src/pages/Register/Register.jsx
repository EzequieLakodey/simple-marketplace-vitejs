// React
import { useState } from "react";

// React Router Dom
import { useNavigate, Link as RouterLink } from "react-router-dom";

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

const registerSchema = yup.object().shape({
    displayName: yup
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(40, "Name must be at most 40 characters")
        .required("Name is required"),
    email: yup
        .string()
        .email("Enter a valid email address")
        .required("Email is required"),
    password: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords must match")
        .required("Confirm your password"),
});

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const handleSubmit = async (values, { setSubmitting }) => {
        setError("");

        try {
            await register(values);
            navigate("/", { replace: true });
        } catch (registerError) {
            setError(
                "We could not create your account. The email may already be in use."
            );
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
                    Create account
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
                                label="Name"
                                value={values.displayName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={
                                    touched.displayName &&
                                    Boolean(errors.displayName)
                                }
                                helperText={
                                    touched.displayName && errors.displayName
                                }
                                fullWidth
                            />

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

                            <TextField
                                name="confirmPassword"
                                label="Confirm password"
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
                                disabled={isSubmitting}>
                                Create account
                            </Button>

                            <Button
                                component={RouterLink}
                                to="/login"
                                variant="text">
                                I already have an account
                            </Button>
                        </Box>
                    )}
                </Formik>
            </Box>
        </Container>
    );
};

export default Register;
