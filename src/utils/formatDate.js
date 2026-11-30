export const formatDateTime = (value, locale = "en") => {
    const date = value?.toDate?.() || (value ? new Date(value) : null);

    if (!date || Number.isNaN(date.getTime())) {
        return "-";
    }

    return new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(date);
};
