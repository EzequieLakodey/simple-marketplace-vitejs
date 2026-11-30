import { useTranslation } from "react-i18next";

// Material Ui
import { Box, Container, Typography } from "@mui/material";

// Components
import User from "../../components/User/User";

const UserData = () => {
    const { t } = useTranslation();

    return (
        <Box component="main">
            <Container
                maxWidth="md"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom
                    sx={{ mb: 4 }}>
                    {t("auth.accountTitle")}
                </Typography>

                <User />
            </Container>
        </Box>
    );
};

export default UserData;
