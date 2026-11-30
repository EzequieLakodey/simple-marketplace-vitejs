import { collection, getDocs } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "../firebase/config";

const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "products"));

    return snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id,
    }));
};

export const useProducts = () =>
    useQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
        staleTime: 1000 * 60 * 5,
    });
