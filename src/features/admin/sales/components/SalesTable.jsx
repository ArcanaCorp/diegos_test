import {
    Eye,
    Trash2,
    ReceiptText,
} from 'lucide-react';

const STATUS_LABELS = {
    completed: 'Completada',
    pending: 'Pendiente',
    cancelled: 'Anulada',
};

export default function SalesTable({
    sales = [],
    loading = false,
    onView,
    onDelete,
}) {
    if (loading) {
        return (
            <div className="sales-table__loading">
                Cargando ventas...
            </div>
        );
    }

    if (!sales.length) {
        return (
            <div className="sales-table__empty">
                <div className="sales-table__empty-icon">
                    <ReceiptText size={28} />
                </div>

                <h3>No hay ventas para mostrar</h3>

                <p>
                    Cuando se registren ventas, aparecerán en este listado.
                </p>
            </div>
        );
    }

    return (
        <div className="sales-table__wrapper">
            <table className="sales-table">
                <thead>
                    <tr>
                        <th>Venta</th>
                        <th>Fecha</th>
                        <th>Cliente</th>
                        <th>Sucursal</th>
                        <th>Vendedor</th>
                        <th>Total</th>
                        <th>Estado</th>
                        <th className="sales-table__actions-heading">
                            Acciones
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {sales.map((sale) => (
                        <tr key={sale.id}>
                            <td>
                                <span className="sales-table__number">
                                    {sale.sale_number || sale.id}
                                </span>
                            </td>

                            <td>{sale.date || '—'}</td>

                            <td>{sale.customer_name || 'Cliente general'}</td>

                            <td>{sale.store_name || '—'}</td>

                            <td>{sale.seller_name || '—'}</td>

                            <td className="sales-table__amount">
                                {sale.formatted_total || '—'}
                            </td>

                            <td>
                                <span
                                    className={`sales-status sales-status--${sale.status}`}
                                >
                                    {STATUS_LABELS[sale.status] || sale.status}
                                </span>
                            </td>

                            <td>
                                <div className="sales-table__actions">
                                    <button
                                        type="button"
                                        title="Ver detalles"
                                        aria-label="Ver detalles"
                                        onClick={() => onView(sale)}
                                    >
                                        <Eye size={17} />
                                    </button>

                                    <button
                                        type="button"
                                        className="sales-table__delete"
                                        title="Eliminar venta"
                                        aria-label="Eliminar venta"
                                        onClick={() => onDelete(sale)}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}