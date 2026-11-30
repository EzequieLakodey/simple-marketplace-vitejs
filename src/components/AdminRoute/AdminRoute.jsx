import { useTranslation } from "react-i18next";
import { Link as RouterLink, Navigate } from "react-router-dom";

// Material Ui
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Typography,
} from "@mui/material";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

// PropTypes
import PropTypes from "prop-types";

const AdminRoute = ({ children }) => {
    const { t } = useTranslation();
    const { user, loading, isAdmin } = useAuth();

    if (loading) {
        return (
            <Box sx={{ display: "grid", placeItems: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    if (!isAdmin) {
        return (
            <Container>
                <Box sx={{ py: 10, textAlign: "center" }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        gutterBottom>
                        403
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}>
                        {t("admin.noAccess")}
                    </Typography>

                    <Button
                        component={RouterLink}
                        to="/"
                        variant="contained">
                        {t("admin.back")}
                    </Button>
                </Box>
            </Container>
        );
    }

    return children;
};

AdminRoute.propTypes = {
    children: PropTypes.node.isRequired,
};

export default AdminRoute;
