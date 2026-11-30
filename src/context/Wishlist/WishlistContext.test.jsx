import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import PropTypes from "prop-types";

import { WishlistProvider, useWishlist } from "./WishlistContext";

const wrapper = ({ children }) => (
    <WishlistProvider>{children}</WishlistProvider>
);

wrapper.propTypes = {
    children: PropTypes.node.isRequired,
};

describe("WishlistContext", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("toggles products in and out of the wishlist", () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });

        act(() => {
            result.current.toggleWishlist("p1");
        });

        expect(result.current.count).toBe(1);
        expect(result.current.isWishlisted("p1")).toBe(true);

        act(() => {
            result.current.toggleWishlist("p1");
        });

        expect(result.current.count).toBe(0);
        expect(result.current.isWishlisted("p1")).toBe(false);
    });

    it("persists the wishlist in localStorage", () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });

        act(() => {
            result.current.toggleWishlist("p1");
        });

        expect(JSON.parse(localStorage.getItem("wishlist"))).toEqual(["p1"]);
    });
});
