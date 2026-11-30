import { useTranslation } from "react-i18next";

// Material Ui
import { IconButton, Tooltip } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";

// Context
import { useColorMode } from "../../../../context/ColorMode/ColorModeContext";

const ColorModeToggle = () => {
    const { t } = useTranslation();
    const { mode, toggleColorMode } = useColorMode();
    const isDark = mode === "dark";
    const label = isDark
        ? t("theme.switchToLight")
        : t("theme.switchToDark");

    return (
        <Tooltip title={label}>
            <IconButton
                aria-label={label}
                onClick={toggleColorMode}>
                {isDark ? (
                    <LightModeOutlinedIcon />
                ) : (
                    <DarkModeOutlinedIcon />
                )}
            </IconButton>
        </Tooltip>
    );
};

export default ColorModeToggle;
