import { collection, getDocs, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";

// Firebase config
import { db } from "../firebase/config";

const toMillis = (timestamp) =>
    timestamp?.toMillis?.() || (timestamp ? new Date(timestamp).getTime() : 0);

const fetchReviews = async (productId) => {
    const snapshot = await getDocs(
        query(collection(db, "reviews"), where("productId", "==", productId))
    );

    return snapshot.docs
        .map((document) => ({ ...document.data(), id: document.id }))
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
};

export const useProductReviews = (productId) =>
    useQuery({
        queryKey: ["reviews", productId],
        queryFn: () => fetchReviews(productId),
        enabled: Boolean(productId),
    });
