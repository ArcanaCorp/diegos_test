export function formatCurrency(value, options = {}) {
    const amount = Number(value);

    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        ...options,
    }).format(Number.isFinite(amount) ? amount : 0);
}
