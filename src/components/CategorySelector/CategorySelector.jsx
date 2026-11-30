import { useTranslation } from "react-i18next";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

// Material Ui
import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
} from "@mui/material";

// Data Hook
import { useCategories } from "../../utils/hooks/useCategories";

const formatCategory = (category) =>
    category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

const CategorySelector = () => {
    const { t } = useTranslation();
    const { data: categories = [] } = useCategories();
    const { categoryId } = useParams();
    const [searchParams] = useSearchParams();
    const navigateToPage = useNavigate();
    const selectedCategory = categoryId || "All";

    const handleCategoryChanger = (category) => {
        const query = searchParams.get("q");
        const search = query ? `?q=${encodeURIComponent(query)}` : "";
        const pathname = category === "All" ? "/" : `/category/${category}`;

        navigateToPage(`${pathname}${search}`);
    };

    return (
        <FormControl sx={{ minWidth: 220 }}>
            <InputLabel id="category-label">{t("nav.category")}</InputLabel>

            <Select
                labelId="category-label"
                label={t("nav.category")}
                size="small"
                value={selectedCategory}
                onChange={(event) => {
                    handleCategoryChanger(event.target.value);
                }}>
                <MenuItem value="All">{t("nav.all")}</MenuItem>

                {categories.map((category) => (
                    <MenuItem
                        key={category}
                        value={category}>
                        {formatCategory(category)}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};

export default CategorySelector;
