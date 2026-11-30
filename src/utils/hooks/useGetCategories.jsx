// FireBase
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

// Tanstack Query
import { useQuery } from "@tanstack/react-query";

const useGetCategories = () => {
    const fetchData = async () => {
        const categoriesCollection = collection(db, "products");
        const querySnapshot = await getDocs(categoriesCollection);
        const categoriesData = [];

        querySnapshot.forEach((doc) => {
            categoriesData.push(doc.data().category);
        });

        return [...new Set(categoriesData)];
    };

    return useQuery(["category"], fetchData);
};

export default useGetCategories;
