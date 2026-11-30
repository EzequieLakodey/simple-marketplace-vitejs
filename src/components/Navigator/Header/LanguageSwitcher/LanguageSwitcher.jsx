import { useTranslation } from "react-i18next";

// Material Ui
import { MenuItem, Select } from "@mui/material";

const LanguageSwitcher = () => {
    const { i18n, t } = useTranslation();
    const current = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en";

    return (
        <Select
            size="small"
            value={current}
            onChange={(event) => i18n.changeLanguage(event.target.value)}
            inputProps={{ "aria-label": t("nav.language") }}
            sx={{
                minWidth: 64,
                "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                },
                "& .MuiSelect-select": {
                    py: 1,
                    px: 1,
                    fontSize: 14,
                    fontWeight: 600,
                },
            }}>
            <MenuItem value="en">EN</MenuItem>
            <MenuItem value="es">ES</MenuItem>
        </Select>
    );
};

export default LanguageSwitcher;
