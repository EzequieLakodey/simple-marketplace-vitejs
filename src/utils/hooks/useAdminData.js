import { collection, getDocs } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "../firebase/config";

const toMillis = (timestamp) =>
    timestamp?.toMillis?.() || (timestamp ? new Date(timestamp).getTime() : 0);

const fetchCollection = async (collectionName) => {
    const snapshot = await getDocs(collection(db, collectionName));

    return snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id,
    }));
};

export const useAdminProducts = () =>
    useQuery({
        queryKey: ["admin-products"],
        queryFn: () => fetchCollection("products"),
    });

export const useAdminOrders = () =>
    useQuery({
        queryKey: ["admin-orders"],
        queryFn: async () => {
            const orders = await fetchCollection("orders");

            return orders.sort(
                (a, b) => toMillis(b.createdAt) - toMillis(a.createdAt)
            );
        },
    });

export const useAdminMessages = () =>
    useQuery({
        queryKey: ["admin-messages"],
        queryFn: async () => {
            const messages = await fetchCollection("messages");

            return messages.sort(
                (a, b) => toMillis(b.createdAt) - toMillis(a.createdAt)
            );
        },
    });
