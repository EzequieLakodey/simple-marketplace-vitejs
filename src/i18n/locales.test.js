import { describe, expect, it } from "vitest";

import en from "./locales/en.json";
import es from "./locales/es.json";

const flattenKeys = (value, prefix = "") =>
    Object.entries(value).flatMap(([key, entry]) => {
        const path = prefix ? `${prefix}.${key}` : key;

        return entry && typeof entry === "object"
            ? flattenKeys(entry, path)
            : [path];
    });

describe("i18n locales", () => {
    it("have the same keys in English and Spanish", () => {
        expect(flattenKeys(es).sort()).toEqual(flattenKeys(en).sort());
    });
});
