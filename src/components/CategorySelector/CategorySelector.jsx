// Router Dom
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

// Material Ui
import {
    Container,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Typography,
} from "@mui/material";

// Data Hook
import { useCategories } from "../../utils/hooks/useCategories";

const formatCategory = (category) =>
    category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

const CategorySelector = () => {
    const { data: categories = [] } = useCategories();
    const { categoryId } = useParams();
    const [searchParams] = useSearchParams();
    const navigateToPage = useNavigate();
    const selectedCategory = categoryId || "All";

    const handleCategoryChanger = (category) => {
        const query = searchParams.get("q");
        const search = query ? `?q=${encodeURIComponent(query)}` : "";
        const pathname =
            category === "All" ? "/" : `/category/${category}`;

        navigateToPage(`${pathname}${search}`);
    };

    return (
        <div>
            <FormControl className="category-selector-container">
                <InputLabel>Category</InputLabel>

                <Select
                    sx={{
                        textAlign: "center",
                    }}
                    label="Category"
                    value={selectedCategory}
                    onChange={(event) => {
                        handleCategoryChanger(event.target.value);
                    }}>
                    <MenuItem
                        className="category-selector-options"
                        value={"All"}
                        key="menu-item-all">
                        <Container disableGutters>
                            <Typography
                                component={"h3"}
                                variant="inherit">
                                All
                            </Typography>
                        </Container>
                    </MenuItem>

                    {categories.map((category) => (
                        <MenuItem
                            key={`menu-item-${category}`}
                            className="category-selector-options"
                            value={category}>
                            <Container disableGutters>
                                <Typography
                                    component={"h3"}
                                    variant="inherit">
                                    {formatCategory(category)}
                                </Typography>
                            </Container>
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </div>
    );
};

export default CategorySelector;
