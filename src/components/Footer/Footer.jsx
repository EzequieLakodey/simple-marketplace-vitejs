import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";

// Material Ui
import {
    Box,
    Container,
    Divider,
    IconButton,
    Link,
    Tooltip,
    Typography,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";

// Config
import { SOCIAL_LINKS } from "../../config/social";
import { SOCIAL_ICONS } from "../../config/socialIcons";

const MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Av.+Corrientes+1234,+Buenos+Aires";

const Footer = () => {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                mt: 8,
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}>
            <Container maxWidth="lg">
                <Box
                    sx={{
                        py: 5,
                        display: "grid",
                        gap: 4,
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "1fr 1fr",
                            md: "1.6fr 1.4fr 1fr 0.8fr",
                        },
                    }}>
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontFamily: "'DM Serif Display', serif" }}>
                            {t("brand.name")}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 1, maxWidth: 320 }}>
                            {t("footer.tagline")}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 600, mb: 1.5 }}>
                            {t("footer.companyHeading")}
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}>
                            {t("footer.companyName")}
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                alignItems: "flex-start",
                                mt: 1,
                            }}>
                            <PlaceOutlinedIcon
                                fontSize="small"
                                sx={{ color: "text.secondary", mt: 0.2 }}
                            />
                            <Box>
                                <Typography
                                    variant="body2"
                                    color="text.secondary">
                                    {t("footer.address")}
                                </Typography>
                                <Link
                                    href={MAPS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="caption"
                                    underline="hover">
                                    {t("footer.viewOnMaps")}
                                </Link>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                alignItems: "center",
                                mt: 1,
                            }}>
                            <PhoneOutlinedIcon
                                fontSize="small"
                                sx={{ color: "text.secondary" }}
                            />
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                {t("footer.phone")}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                alignItems: "center",
                                mt: 1,
                            }}>
                            <EmailOutlinedIcon
                                fontSize="small"
                                sx={{ color: "text.secondary" }}
                            />
                            <Link
                                href={`mailto:${t("footer.email")}`}
                                variant="body2"
                                underline="hover"
                                color="text.secondary">
                                {t("footer.email")}
                            </Link>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                alignItems: "center",
                                mt: 1,
                            }}>
                            <ScheduleOutlinedIcon
                                fontSize="small"
                                sx={{ color: "text.secondary" }}
                            />
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                {t("footer.hours")}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                alignItems: "center",
                                mt: 1,
                            }}>
                            <ReceiptLongOutlinedIcon
                                fontSize="small"
                                sx={{ color: "text.secondary" }}
                            />
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                {t("footer.taxId")} · {t("footer.billing")}
                            </Typography>
                        </Box>
                    </Box>

                    <Box>
                        <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 600, mb: 1.5 }}>
                            {t("footer.legalHeading")}
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}>
                            <Link
                                component={RouterLink}
                                to="/"
                                underline="hover"
                                color="inherit"
                                variant="body2">
                                {t("home.heroCta")}
                            </Link>

                            <Link
                                component={RouterLink}
                                to="/contact"
                                underline="hover"
                                color="inherit"
                                variant="body2">
                                {t("footer.contact")}
                            </Link>

                            <Link
                                component={RouterLink}
                                to="/terms"
                                underline="hover"
                                color="inherit"
                                variant="body2">
                                {t("footer.terms")}
                            </Link>

                            <Link
                                component={RouterLink}
                                to="/privacy"
                                underline="hover"
                                color="inherit"
                                variant="body2">
                                {t("footer.privacy")}
                            </Link>
                        </Box>
                    </Box>

                    <Box>
                        <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 600, mb: 1.5 }}>
                            {t("footer.followHeading")}
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 0.5,
                            }}>
                            {SOCIAL_LINKS.map(({ key, href }) => {
                                const Icon = SOCIAL_ICONS[key];
                                const label = t(`social.${key}`);

                                return (
                                    <Tooltip
                                        key={key}
                                        title={label}>
                                        <IconButton
                                            component="a"
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            size="small">
                                            <Icon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                );
                            })}
                        </Box>
                    </Box>
                </Box>

                <Divider />

                <Box
                    sx={{
                        py: 2,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        justifyContent: "space-between",
                    }}>
                    <Typography
                        variant="caption"
                        color="text.secondary">
                        {t("footer.rights", { year })}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary">
                        {t("footer.demo")}
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
