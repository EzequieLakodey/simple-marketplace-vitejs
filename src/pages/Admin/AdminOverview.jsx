import { useTranslation } from "react-i18next";

// Material Ui
import { Paper, Typography } from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

// Hooks
import {
    useAdminMessages,
    useAdminOrders,
    useAdminProducts,
} from "../../utils/hooks/useAdminData";

// Utils
import { formatCurrency } from "../../utils/formatCurrency";

// PropTypes
import PropTypes from "prop-types";

const StatCard = ({ label, value }) => (
    <Paper
        elevation={0}
        sx={{
            p: 3,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
            height: "100%",
        }}>
        <Typography
            variant="h4"
            sx={{ fontWeight: 600 }}>
            {value}
        </Typography>

        <Typography
            variant="body2"
            color="text.secondary">
            {label}
        </Typography>
    </Paper>
);

StatCard.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
};

const AdminOverview = () => {
    const { t, i18n } = useTranslation();
    const { data: products = [] } = useAdminProducts();
    const { data: orders = [] } = useAdminOrders();
    const { data: messages = [] } = useAdminMessages();

    const revenue = orders
        .filter(
            (order) => order.status === "paid" || order.status === "completed"
        )
        .reduce((total, order) => total + (Number(order.total) || 0), 0);
    const pending = orders.filter(
        (order) => order.status !== "completed"
    ).length;
    const newMessages = messages.filter(
        (message) => (message.status || "new") === "new"
    ).length;
    const hidden = products.filter(
        (product) => product.visible === false
    ).length;
    const lowStock = products.filter(
        (product) => Number(product.stock) < 10
    ).length;

    return (
        <Grid
            container
            spacing={3}>
            <Grid
                xs={12}
                sm={6}
                md={3}>
                <StatCard
                    label={t("admin.overview.products")}
                    value={products.length}
                />
            </Grid>

            <Grid
                xs={12}
                sm={6}
                md={3}>
                <StatCard
                    label={t("admin.overview.hidden")}
                    value={hidden}
                />
            </Grid>

            <Grid
                xs={12}
                sm={6}
                md={3}>
                <StatCard
                    label={t("admin.overview.lowStock")}
                    value={lowStock}
                />
            </Grid>

            <Grid
                xs={12}
                sm={6}
                md={3}>
                <StatCard
                    label={t("admin.overview.revenue")}
                    value={formatCurrency(revenue, i18n.language)}
                />
            </Grid>

            <Grid
                xs={12}
                sm={6}
                md={4}>
                <StatCard
                    label={t("admin.overview.orders")}
                    value={orders.length}
                />
            </Grid>

            <Grid
                xs={12}
                sm={6}
                md={4}>
                <StatCard
                    label={t("admin.overview.pending")}
                    value={pending}
                />
            </Grid>

            <Grid
                xs={12}
                sm={6}
                md={4}>
                <StatCard
                    label={t("admin.overview.messages")}
                    value={newMessages}
                />
            </Grid>
        </Grid>
    );
};

export default AdminOverview;
