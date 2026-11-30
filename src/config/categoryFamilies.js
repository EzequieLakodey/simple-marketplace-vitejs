export const CATEGORY_FAMILIES = [
    {
        key: "electronics",
        categories: [
            "laptops",
            "smartphones",
            "tablets",
            "mobile-accessories",
        ],
    },
    {
        key: "fashion",
        categories: [
            "mens-shirts",
            "mens-shoes",
            "mens-watches",
            "womens-dresses",
            "womens-bags",
            "womens-shoes",
            "womens-jewellery",
            "womens-watches",
            "tops",
            "sunglasses",
        ],
    },
    {
        key: "home",
        categories: [
            "furniture",
            "home-decoration",
            "kitchen-accessories",
        ],
    },
    {
        key: "beauty",
        categories: ["beauty", "fragrances", "skin-care"],
    },
    {
        key: "lifestyle",
        categories: ["groceries", "sports-accessories", "motorcycle"],
    },
];

export const getCategoryFamily = (category) =>
    CATEGORY_FAMILIES.find((family) => family.categories.includes(category))
        ?.key || "other";
