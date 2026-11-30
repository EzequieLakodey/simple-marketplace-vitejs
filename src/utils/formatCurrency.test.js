import { describe, expect, it } from "vitest";

import { formatCurrency } from "./formatCurrency";

describe("formatCurrency", () => {
    it("formats numbers as USD", () => {
        expect(formatCurrency(10, "en")).toMatch(/\$10\.00/);
    });

    it("falls back to zero for invalid values", () => {
        expect(formatCurrency(undefined, "en")).toMatch(/\$0\.00/);
    });
});
