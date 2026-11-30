// React
import { useState } from "react";

// React Router Dom
import { NavLink, useNavigate } from "react-router-dom";

// Material Ui
import {
    Avatar,
    Box,
    Divider,
    IconButton,
    Menu,
    MenuItem,
    Tooltip,
} from "@mui/material";

// Context
import { useAuth } from "../../../../context/Auth/AuthContext";

const DashBoard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [anchorElUser, setAnchorElUser] = useState(null);

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const handleLogout = async () => {
        handleCloseUserMenu();
        await logout();
        navigate("/");
    };

    const initials = user?.displayName?.charAt(0)?.toUpperCase() || "?";

    return (
        <div className="dashboard-container">
            <Box>
                <Tooltip title={user ? "Account" : "Sign in"}>
                    <IconButton
                        className="settings-btn"
                        onClick={handleOpenUserMenu}>
                        <Avatar
                            src={user?.photoURL || undefined}
                            alt={user?.displayName || "Guest user"}
                            className="dashboard-user-icon">
                            {initials}
                        </Avatar>
                    </IconButton>
                </Tooltip>
            </Box>

            <Box className="user-settings-container">
                <Menu
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                        vertical: "top",
                        horizontal: "right",
                    }}
                    keepMounted
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}>
                    {user
                        ? [
                            <MenuItem
                                key="account"
                                component={NavLink}
                                to="/user"
                                onClick={handleCloseUserMenu}>
                                  My account
                            </MenuItem>,
                            <Divider key="divider" />,
                            <MenuItem
                                key="logout"
                                onClick={handleLogout}>
                                  Log out
                            </MenuItem>,
                        ]
                        : [
                            <MenuItem
                                key="login"
                                component={NavLink}
                                to="/login"
                                onClick={handleCloseUserMenu}>
                                  Sign in
                            </MenuItem>,
                            <MenuItem
                                key="register"
                                component={NavLink}
                                to="/register"
                                onClick={handleCloseUserMenu}>
                                  Create account
                            </MenuItem>,
                        ]}
                </Menu>
            </Box>
        </div>
    );
};

export default DashBoard;
