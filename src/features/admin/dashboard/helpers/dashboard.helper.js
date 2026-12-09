import { formatCurrency } from '@/shared/utils/format/currency';
import { formatDate } from '@/shared/utils/date/format-date';

export { formatCurrency, formatDate };

export const formatPercentage = (value) => {
    const percentage = Number(value) || 0;
    const prefix = percentage > 0 ? '+' : '';

    return `${prefix}${percentage.toFixed(1)}%`;
};

export function normalizeSalesChart(data) {
    if (!Array.isArray(data)) return [];

    return data.map((item) => ({
        label: item.label ?? item.date ?? item.day ?? item.fecha ?? '',
        amount: Number(
            item.amount ??
            item.sales ??
            item.total ??
            item.total_sales ??
            item.ventas ??
            0
        ),
    }));
}

export function normalizeRecentActivity(data) {
    if (!Array.isArray(data)) return [];

    return data.map((item, index) => ({
        id: item.id ?? item.sale_id ?? item.reference ?? `activity-${index}`,
        description:
            item.description ??
            item.sale_number ??
            item.document_number ??
            item.reference ??
            'Venta registrada',
        amount: Number(item.amount ?? item.total ?? item.total_amount ?? 0),
        createdAt: item.created_at ?? item.date ?? item.createdAt ?? null,
        type: item.type ?? 'sale',
    }));
}

export function normalizeLowStock(data) {
    if (!Array.isArray(data)) return [];

    return data.map((item, index) => ({
        id: item.id ?? item.product_id ?? `product-${index}`,
        name: item.name ?? item.product_name ?? 'Producto',
        stock: Number(item.stock ?? item.current_stock ?? item.quantity ?? 0),
        minimumStock: Number(
            item.minimum_stock ??
            item.min_stock ??
            item.minimum_quantity ??
            0
        ),
    }));
}
