import { describe, expect, it } from "vitest";

import { DEFAULT_TAX_RATE, calculateOrderTotals } from "./tax";

describe("calculateOrderTotals", () => {
    it("calculates exclusive taxes in cents", () => {
        const totals = calculateOrderTotals([
            { price: 10.99, count: 2, taxRate: 21 },
        ]);

        expect(totals.subtotalCents).toBe(2198);
        expect(totals.taxCents).toBe(462);
        expect(totals.totalCents).toBe(2660);
        expect(totals.total).toBe(26.6);
    });

    it("uses the default tax rate when the item has none", () => {
        const totals = calculateOrderTotals([{ price: 100, count: 1 }]);

        expect(totals.taxCents).toBe(Math.round(10000 * DEFAULT_TAX_RATE / 100));
        expect(totals.total).toBe(121);
    });

    it("supports mixed tax rates and zero", () => {
        const totals = calculateOrderTotals([
            { price: 100, count: 1, taxRate: 21 },
            { price: 50, count: 2, taxRate: 0 },
        ]);

        expect(totals.subtotalCents).toBe(20000);
        expect(totals.taxCents).toBe(2100);
        expect(totals.totalCents).toBe(22100);
    });
});
