import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import PropTypes from "prop-types";

import { CartProvider, useCart } from "./CartContext";

const product = {
    id: "p1",
    title: "Test product",
    price: 10,
    stock: 3,
    image: "/products/placeholder.svg",
    taxRate: 0,
};

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

wrapper.propTypes = {
    children: PropTypes.node.isRequired,
};

describe("CartContext", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("adds items and clamps the quantity to the stock", () => {
        const { result } = renderHook(() => useCart(), { wrapper });

        act(() => {
            result.current.AddItemsToCart(product, 5);
        });

        expect(result.current.cart).toHaveLength(1);
        expect(result.current.cart[0].count).toBe(3);
        expect(result.current.cartCount).toBe(3);
        expect(result.current.cartTotal).toBe(30);
    });

    it("does not increment past the available stock", () => {
        const { result } = renderHook(() => useCart(), { wrapper });

        act(() => {
            result.current.AddItemsToCart(product, 3);
        });
        act(() => {
            result.current.incrementItem("p1");
        });

        expect(result.current.cart[0].count).toBe(3);
    });

    it("decrements and removes the item when reaching zero", () => {
        const { result } = renderHook(() => useCart(), { wrapper });

        act(() => {
            result.current.AddItemsToCart(product, 2);
        });
        act(() => {
            result.current.decrementItem("p1");
        });

        expect(result.current.cart[0].count).toBe(1);

        act(() => {
            result.current.decrementItem("p1");
        });

        expect(result.current.cart).toHaveLength(0);
    });

    it("removes and clears items", () => {
        const { result } = renderHook(() => useCart(), { wrapper });

        act(() => {
            result.current.AddItemsToCart(product, 2);
        });
        act(() => {
            result.current.removeItemFromCart(product);
        });

        expect(result.current.cart).toHaveLength(0);

        act(() => {
            result.current.AddItemsToCart(product, 1);
        });
        act(() => {
            result.current.clearCart();
        });

        expect(result.current.cart).toHaveLength(0);
    });

    it("persists the cart in localStorage", () => {
        const { result } = renderHook(() => useCart(), { wrapper });

        act(() => {
            result.current.AddItemsToCart(product, 2);
        });

        expect(JSON.parse(localStorage.getItem("cart"))).toHaveLength(1);
    });

    it("calculates exclusive taxes for the cart total", () => {
        const { result } = renderHook(() => useCart(), { wrapper });

        act(() => {
            result.current.AddItemsToCart(
                { ...product, taxRate: 21 },
                1
            );
        });

        expect(result.current.cartSubtotal).toBe(10);
        expect(result.current.cartTax).toBe(2.1);
        expect(result.current.cartTotal).toBe(12.1);
    });
});
