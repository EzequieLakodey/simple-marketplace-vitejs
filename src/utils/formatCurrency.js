export const formatCurrency = (value, locale = "en") =>
    new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "USD",
    }).format(Number(value) || 0);
