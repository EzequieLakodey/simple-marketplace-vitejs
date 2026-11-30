import { useTranslation } from "react-i18next";

// Material Ui
import { Avatar, Paper, Typography } from "@mui/material";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

const User = () => {
    const { t } = useTranslation();
    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <Paper
            elevation={0}
            sx={{
                p: 4,
                maxWidth: 480,
                mx: "auto",
                textAlign: "center",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 4,
            }}>
            <Avatar
                src={user.photoURL || undefined}
                alt={user.displayName || t("account.guest")}
                sx={{
                    width: 72,
                    height: 72,
                    mx: "auto",
                    mb: 2,
                    fontSize: 28,
                    bgcolor: "secondary.main",
                }}>
                {user.displayName?.charAt(0)?.toUpperCase()}
            </Avatar>

            <Typography
                variant="h5"
                component="h2"
                gutterBottom>
                {user.displayName || t("account.guest")}
            </Typography>

            <Typography
                variant="body2"
                color="text.secondary">
                {t("auth.signedInAs")}
            </Typography>

            <Typography variant="body1">{user.email}</Typography>
        </Paper>
    );
};

export default User;
