import { describe, expect, it } from "vitest";

import { formatCategory } from "./formatCategory";

describe("formatCategory", () => {
    it("formats slugs with hyphens", () => {
        expect(formatCategory("mens-shirts")).toBe("Mens Shirts");
    });

    it("formats single words", () => {
        expect(formatCategory("electronics")).toBe("Electronics");
    });
});
