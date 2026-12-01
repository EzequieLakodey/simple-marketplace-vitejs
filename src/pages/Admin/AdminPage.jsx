// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// Material Ui
import {
    Alert,
    Box,
    Container,
    Tab,
    Tabs,
    Typography,
} from "@mui/material";

// Components
import AdminMessages from "./AdminMessages";
import AdminOrders from "./AdminOrders";
import AdminOverview from "./AdminOverview";
import AdminProducts from "./AdminProducts";
import AdminTaxes from "./AdminTaxes";

const AdminPage = () => {
    const { t } = useTranslation();
    const [tab, setTab] = useState(0);

    return (
        <Box component="main">
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 4, md: 6 } }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom>
                    {t("admin.title")}
                </Typography>

                <Alert
                    severity="info"
                    sx={{ mb: 3 }}>
                    {t("admin.demoNote")}
                </Alert>

                <Tabs
                    value={tab}
                    onChange={(_event, value) => setTab(value)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        mb: 3,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                    }}>
                    <Tab label={t("admin.tabs.overview")} />
                    <Tab label={t("admin.tabs.products")} />
                    <Tab label={t("admin.tabs.taxes")} />
                    <Tab label={t("admin.tabs.orders")} />
                    <Tab label={t("admin.tabs.messages")} />
                </Tabs>

                {tab === 0 && <AdminOverview />}
                {tab === 1 && <AdminProducts />}
                {tab === 2 && <AdminTaxes />}
                {tab === 3 && <AdminOrders />}
                {tab === 4 && <AdminMessages />}
            </Container>
        </Box>
    );
};

export default AdminPage;
