// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// React Router Dom
import { NavLink, useNavigate } from "react-router-dom";

// Material Ui
import {
    Avatar,
    Divider,
    IconButton,
    Menu,
    MenuItem,
    Tooltip,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

// Context
import { useAuth } from "../../../../context/Auth/AuthContext";

const DashBoard = () => {
    const { t } = useTranslation();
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

    const initials = user?.displayName?.charAt(0)?.toUpperCase();

    return (
        <>
            <Tooltip title={user ? t("account.menu") : t("account.login")}>
                <IconButton
                    aria-label={t("account.menu")}
                    onClick={handleOpenUserMenu}>
                    <Avatar
                        src={user?.photoURL || undefined}
                        alt={user?.displayName || t("account.guest")}
                        sx={{
                            width: 34,
                            height: 34,
                            bgcolor: user ? "secondary.main" : "primary.main",
                            fontSize: 15,
                        }}>
                        {user ? initials : <PersonOutlineIcon fontSize="small" />}
                    </Avatar>
                </IconButton>
            </Tooltip>

            <Menu
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                    vertical: "bottom",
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
                            {t("account.myAccount")}
                        </MenuItem>,
                        <MenuItem
                            key="orders"
                            component={NavLink}
                            to="/orders"
                            onClick={handleCloseUserMenu}>
                            {t("account.myOrders")}
                        </MenuItem>,
                        <Divider key="divider" />,
                        <MenuItem
                            key="logout"
                            onClick={handleLogout}>
                            {t("account.logout")}
                        </MenuItem>,
                    ]
                    : [
                        <MenuItem
                            key="login"
                            component={NavLink}
                            to="/login"
                            onClick={handleCloseUserMenu}>
                            {t("account.login")}
                        </MenuItem>,
                        <MenuItem
                            key="register"
                            component={NavLink}
                            to="/register"
                            onClick={handleCloseUserMenu}>
                            {t("account.register")}
                        </MenuItem>,
                    ]}
            </Menu>
        </>
    );
};

export default DashBoard;
