import { useTranslation } from "react-i18next";

// Material Ui
import { IconButton, Paper, Tooltip } from "@mui/material";

// Config
import { SOCIAL_LINKS } from "../../config/social";
import { SOCIAL_ICONS } from "../../config/socialIcons";

const SocialPins = () => {
    const { t } = useTranslation();

    const renderItems = () =>
        SOCIAL_LINKS.map(({ key, href }) => {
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
        });

    return (
        <>
            <Paper
                elevation={4}
                sx={{
                    position: "fixed",
                    right: 16,
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 1090,
                    display: { xs: "none", md: "flex" },
                    flexDirection: "column",
                    gap: 0.5,
                    p: 0.75,
                    borderRadius: 999,
                    border: "1px solid",
                    borderColor: "divider",
                }}>
                {renderItems()}
            </Paper>

            <Paper
                elevation={4}
                sx={{
                    position: "fixed",
                    left: "50%",
                    bottom: 12,
                    transform: "translateX(-50%)",
                    zIndex: 1090,
                    display: { xs: "flex", md: "none" },
                    gap: 0.5,
                    p: 0.75,
                    borderRadius: 999,
                    border: "1px solid",
                    borderColor: "divider",
                }}>
                {renderItems()}
            </Paper>
        </>
    );
};

export default SocialPins;
