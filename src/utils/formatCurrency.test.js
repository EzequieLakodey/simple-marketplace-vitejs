import { describe, expect, it } from "vitest";

import { formatCurrency } from "./formatCurrency";

describe("formatCurrency", () => {
    it("formats numbers in the store currency (ARS)", () => {
        const value = formatCurrency(10, "en");
        expect(value).toContain("ARS");
        expect(value).toMatch(/10[.,]00/);
    });

    it("formats explicit currencies like USD", () => {
        expect(formatCurrency(10, "en", "usd")).toMatch(/\$10\.00/);
    });

    it("falls back to zero for invalid values", () => {
        expect(formatCurrency(undefined, "en")).toMatch(/0[.,]00/);
    });
});
