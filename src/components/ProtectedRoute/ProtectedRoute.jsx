// React Router Dom
import { Navigate, useLocation } from "react-router-dom";

// Material Ui
import { Box, CircularProgress } from "@mui/material";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

// PropTypes
import PropTypes from "prop-types";

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress color="success" />
            </Box>
        );
    }

    if (!user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    return children;
};

ProtectedRoute.propTypes = {
    children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
