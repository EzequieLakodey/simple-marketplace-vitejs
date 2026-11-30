import { useProducts } from "./useProducts";

export const useCategories = () => {
    const { data, isLoading, isError } = useProducts();

    const categories = [
        ...new Set((data || []).map((product) => product.category)),
    ].sort();

    return { data: categories, isLoading, isError };
};
