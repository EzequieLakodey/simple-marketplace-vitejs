// React
import { createContext, useContext, useEffect, useState } from "react";

// PropTypes
import PropTypes from "prop-types";

const WishlistContext = createContext();

const readStoredWishlist = () => {
    try {
        const stored = localStorage.getItem("wishlist");
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

export const WishlistProvider = ({ children }) => {
    const [ids, setIds] = useState(readStoredWishlist);

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(ids));
    }, [ids]);

    const toggleWishlist = (id) => {
        setIds((previousIds) =>
            previousIds.includes(id)
                ? previousIds.filter((item) => item !== id)
                : [...previousIds, id]
        );
    };

    const isWishlisted = (id) => ids.includes(id);
    const clearWishlist = () => setIds([]);

    return (
        <WishlistContext.Provider
            value={{
                ids,
                count: ids.length,
                toggleWishlist,
                isWishlisted,
                clearWishlist,
            }}>
            {children}
        </WishlistContext.Provider>
    );
};

WishlistProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export const useWishlist = () => useContext(WishlistContext);
