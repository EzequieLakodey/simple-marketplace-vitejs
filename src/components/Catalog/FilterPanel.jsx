import { useTranslation } from "react-i18next";

// Material Ui
import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    FormGroup,
    Typography,
} from "@mui/material";

// Utils
import { formatCategory } from "../../utils/formatCategory";

// PropTypes
import PropTypes from "prop-types";

const FilterPanel = ({
    groups,
    counts,
    selectedCategories,
    onToggle,
    onClear,
    isLoading,
}) => {
    const { t } = useTranslation();

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                }}>
                <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600 }}>
                    {t("filters.title")}
                </Typography>

                {selectedCategories.length > 0 && (
                    <Button
                        size="small"
                        onClick={onClear}>
                        {t("filters.clear")}
                    </Button>
                )}
            </Box>

            {isLoading ? (
                <Typography
                    variant="body2"
                    color="text.secondary">
                    {t("common.loading")}
                </Typography>
            ) : (
                groups.map((group) => (
                    <Box
                        key={group.key}
                        sx={{ mb: 2.5 }}>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                                display: "block",
                                textTransform: "uppercase",
                                fontWeight: 600,
                                letterSpacing: 0.6,
                                mb: 0.5,
                            }}>
                            {t(`filters.families.${group.key}`)}
                        </Typography>

                        <FormGroup>
                            {group.categories.map((category) => (
                                <FormControlLabel
                                    key={category}
                                    sx={{
                                        width: "100%",
                                        mr: 0,
                                    }}
                                    control={
                                        <Checkbox
                                            size="small"
                                            checked={selectedCategories.includes(
                                                category
                                            )}
                                            onChange={() =>
                                                onToggle(category)
                                            }
                                        />
                                    }
                                    label={
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent:
                                                    "space-between",
                                                alignItems: "center",
                                                width: "100%",
                                                gap: 1,
                                            }}>
                                            <span>
                                                {formatCategory(category)}
                                            </span>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary">
                                                {counts[category] || 0}
                                            </Typography>
                                        </Box>
                                    }
                                />
                            ))}
                        </FormGroup>
                    </Box>
                ))
            )}
        </Box>
    );
};

FilterPanel.propTypes = {
    groups: PropTypes.arrayOf(
        PropTypes.shape({
            key: PropTypes.string.isRequired,
            categories: PropTypes.arrayOf(PropTypes.string).isRequired,
        })
    ).isRequired,
    counts: PropTypes.objectOf(PropTypes.number).isRequired,
    selectedCategories: PropTypes.arrayOf(PropTypes.string).isRequired,
    onToggle: PropTypes.func.isRequired,
    onClear: PropTypes.func.isRequired,
    isLoading: PropTypes.bool,
};

export default FilterPanel;
