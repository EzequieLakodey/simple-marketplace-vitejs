import { STORE_CURRENCY } from "../../shared/tax.js";

export const formatCurrency = (
    value,
    locale = "en",
    currency = STORE_CURRENCY
) =>
    new Intl.NumberFormat(locale, {
        style: "currency",
        currency: String(currency || STORE_CURRENCY).toUpperCase(),
    }).format(Number(value) || 0);
