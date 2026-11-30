import { collection, getDocs, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";

// Firebase config
import { db } from "../firebase/config";

// Context
import { useAuth } from "../../context/Auth/AuthContext";

const toMillis = (timestamp) =>
    timestamp?.toMillis?.() || (timestamp ? new Date(timestamp).getTime() : 0);

const fetchMyOrders = async (userId) => {
    const snapshot = await getDocs(
        query(collection(db, "orders"), where("userId", "==", userId))
    );

    return snapshot.docs
        .map((document) => ({ ...document.data(), id: document.id }))
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
};

export const useMyOrders = () => {
    const { user } = useAuth();

    return useQuery({
        queryKey: ["my-orders", user?.uid],
        queryFn: () => fetchMyOrders(user.uid),
        enabled: Boolean(user),
    });
};
