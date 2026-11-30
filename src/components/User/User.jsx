// Material Ui
import { Avatar, Box, Paper, Typography } from "@mui/material";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

const User = () => {
    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <Paper
            elevation={0}
            sx={{ p: 4, maxWidth: 480, mx: "auto", textAlign: "center" }}>
            <Avatar
                src={user.photoURL || undefined}
                alt={user.displayName || "User"}
                sx={{ width: 72, height: 72, mx: "auto", mb: 2, fontSize: 28 }}>
                {user.displayName?.charAt(0)?.toUpperCase()}
            </Avatar>

            <Typography
                variant="h5"
                component="h2"
                gutterBottom>
                {user.displayName || "User"}
            </Typography>

            <Box>
                <Typography
                    variant="body1"
                    color="text.secondary">
                    {user.email}
                </Typography>
            </Box>
        </Paper>
    );
};

export default User;
