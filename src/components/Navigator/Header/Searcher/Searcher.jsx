import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

// Material Ui
import { Box, IconButton, InputBase } from "@mui/material";

// Icons
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

/* Imports */

const Searcher = () => {
    const { t } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const updateQuery = (value) => {
        const nextParams = new URLSearchParams(searchParams);

        if (value) {
            nextParams.set("q", value);
        } else {
            nextParams.delete("q");
        }

        nextParams.delete("page");
        setSearchParams(nextParams, { replace: true });
    };

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                height: 40,
                px: 1.5,
                borderRadius: 999,
                bgcolor: (theme) => theme.palette.surfaceMuted,
            }}>
            <SearchIcon
                fontSize="small"
                sx={{ color: "text.secondary" }}
            />

            <InputBase
                placeholder={t("nav.searchPlaceholder")}
                inputProps={{ "aria-label": t("nav.searchPlaceholder") }}
                sx={{ flex: 1, fontSize: 14 }}
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
            />

            {query && (
                <IconButton
                    aria-label={t("nav.clearSearch")}
                    size="small"
                    onClick={() => updateQuery("")}>
                    <CloseIcon fontSize="small" />
                </IconButton>
            )}
        </Box>
    );
};

export default Searcher;
