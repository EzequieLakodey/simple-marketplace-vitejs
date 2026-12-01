// React
import { createContext, useContext, useEffect, useState } from "react";

// Utils
import { calculateOrderTotals } from "../../utils/tax";

// PropTypes
import PropTypes from "prop-types";

/* Imports */

export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const readStoredCart = () => {
    try {
        const storedCart = localStorage.getItem("cart");
        return storedCart ? JSON.parse(storedCart) : [];
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(readStoredCart);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const AddItemsToCart = (data, count = 1) => {
        setCart((prevCart) => {
            const max = typeof data.stock === "number" ? data.stock : Infinity;
            const existingItem = prevCart.find((item) => item.id === data.id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === data.id
                        ? {
                            ...item,
                            count: Math.min(item.count + count, max),
                        }
                        : item
                );
            }

            return [...prevCart, { ...data, count: Math.min(count, max) }];
        });
    };

    const removeItemFromCart = (data) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== data.id));
    };

    const incrementItem = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) => {
                if (item.id !== id) {
                    return item;
                }

                const max =
                    typeof item.stock === "number" ? item.stock : Infinity;

                return item.count >= max
                    ? item
                    : { ...item, count: item.count + 1 };
            })
        );
    };

    const decrementItem = (id) => {
        setCart((prevCart) =>
            prevCart.flatMap((item) => {
                if (item.id !== id) {
                    return [item];
                }

                if (item.count <= 1) {
                    return [];
                }

                return [{ ...item, count: item.count - 1 }];
            })
        );
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((total, item) => total + item.count, 0);
    const totals = calculateOrderTotals(cart);

    return (
        <CartContext.Provider
            value={{
                cart,
                setCart,
                cartCount,
                cartSubtotal: totals.subtotal,
                cartTax: totals.tax,
                cartTotal: totals.total,
                AddItemsToCart,
                removeItemFromCart,
                incrementItem,
                decrementItem,
                clearCart,
            }}>
            {children}
        </CartContext.Provider>
    );
};

CartProvider.propTypes = {
    children: PropTypes.node.isRequired,
};
