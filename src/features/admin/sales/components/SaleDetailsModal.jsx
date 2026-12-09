'use client';

import { X, ReceiptText } from 'lucide-react';

export default function SaleDetailsModal({
    open,
    sale,
    onClose,
}) {
    if (!open || !sale) return null;

    const items = sale.items || [];
    const payments = sale.payments || [];

    return (
        <div
            className="sales-modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="sales-modal sales-modal--details"
                role="dialog"
                aria-modal="true"
                aria-labelledby="sale-details-title"
            >
                <header className="sales-modal__header">
                    <div>
                        <h2 id="sale-details-title" className="sales-modal__title">
                            Detalle de venta
                        </h2>

                        <p className="sales-modal__subtitle">
                            {sale.sale_number || sale.id}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="sales-modal__close"
                        onClick={onClose}
                        aria-label="Cerrar"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="sales-modal__body">
                    <div className="sale-detail-grid">
                        <Detail label="Cliente" value={sale.customer_name} />
                        <Detail label="Fecha" value={sale.date} />
                        <Detail label="Sucursal" value={sale.store_name} />
                        <Detail label="Vendedor" value={sale.seller_name} />
                        <Detail label="Estado" value={sale.status} />
                        <Detail label="Total" value={sale.formatted_total} />
                    </div>

                    <section className="sale-detail-section">
                        <h3>Productos vendidos</h3>

                        {items.length ? (
                            <div className="sale-detail-items">
                                {items.map((item, index) => (
                                    <div
                                        className="sale-detail-item"
                                        key={item.id || index}
                                    >
                                        <div>
                                            <strong>
                                                {item.product_name || item.name || 'Producto'}
                                            </strong>
                                            <span>
                                                {item.quantity} × {item.formatted_price || '—'}
                                            </span>
                                        </div>

                                        <strong>
                                            {item.formatted_subtotal || '—'}
                                        </strong>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="sales-modal__empty">
                                No hay productos cargados para esta venta.
                            </p>
                        )}
                    </section>

                    <section className="sale-detail-section">
                        <h3>Pagos</h3>

                        {payments.length ? (
                            <div className="sale-detail-items">
                                {payments.map((payment, index) => (
                                    <div
                                        className="sale-detail-item"
                                        key={payment.id || index}
                                    >
                                        <span>
                                            {payment.method_name || 'Método de pago'}
                                        </span>

                                        <strong>
                                            {payment.formatted_amount || '—'}
                                        </strong>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="sales-modal__empty">
                                No hay información de pagos disponible.
                            </p>
                        )}
                    </section>

                    <div className="sale-detail-total">
                        <span>Total de la venta</span>
                        <strong>{sale.formatted_total || '—'}</strong>
                    </div>
                </div>

                <footer className="sales-modal__footer">
                    <button
                        type="button"
                        className="sales-button sales-button--secondary"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>
                </footer>
            </section>
        </div>
    );
}

function Detail({ label, value }) {
    return (
        <div className="sale-detail-field">
            <span>{label}</span>
            <strong>{value || '—'}</strong>
        </div>
    );
}