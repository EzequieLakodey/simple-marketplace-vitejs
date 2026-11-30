import { doc, getDoc } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "../firebase/config";

const fetchProduct = async (id) => {
    const snapshot = await getDoc(doc(db, "products", id));

    if (!snapshot.exists()) {
        return null;
    }

    return { ...snapshot.data(), id: snapshot.id };
};

export const useProduct = (id) =>
    useQuery({
        queryKey: ["product", id],
        queryFn: () => fetchProduct(id),
        enabled: Boolean(id),
    });
