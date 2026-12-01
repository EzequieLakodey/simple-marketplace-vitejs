export const STORE_CURRENCY = "ars";
export const DEFAULT_TAX_RATE = 21;

const toCents = (value) => Math.round((Number(value) || 0) * 100);

export const calculateOrderTotals = (items = []) => {
    let subtotalCents = 0;
    let taxCents = 0;

    items.forEach((item) => {
        const unitCents = toCents(item.price);
        const quantity = Math.max(
            1,
            Number(item.count ?? item.quantity) || 1
        );
        const rawRate = Number(item.taxRate);
        const rate = Number.isFinite(rawRate) ? rawRate : DEFAULT_TAX_RATE;
        const lineSubtotalCents = unitCents * quantity;
        const lineTaxCents = Math.round((lineSubtotalCents * rate) / 100);

        subtotalCents += lineSubtotalCents;
        taxCents += lineTaxCents;
    });

    const totalCents = subtotalCents + taxCents;

    return {
        subtotalCents,
        taxCents,
        totalCents,
        subtotal: subtotalCents / 100,
        tax: taxCents / 100,
        total: totalCents / 100,
    };
};
