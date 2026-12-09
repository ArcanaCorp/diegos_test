'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, LockKeyhole, X } from 'lucide-react';

export default function DeleteSaleModal({
    open,
    sale,
    loading = false,
    error = '',
    onClose,
    onConfirm,
}) {
    const [pin, setPin] = useState('');

    useEffect(() => {
        if (open) setPin('');
    }, [open, sale?.id]);

    if (!open || !sale) return null;

    const validLength = /^\d{6}$/.test(pin);

    function handleSubmit(event) {
        event.preventDefault();

        if (!validLength || loading) return;

        onConfirm(pin);
    }

    return (
        <div
            className="sales-modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <section
                className="sales-modal sales-modal--delete"
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-sale-title"
            >
                <header className="sales-modal__header">
                    <div>
                        <h2 id="delete-sale-title" className="sales-modal__title">
                            Eliminar venta
                        </h2>

                        <p className="sales-modal__subtitle">
                            {sale.sale_number || sale.id}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="sales-modal__close"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Cerrar"
                    >
                        <X size={20} />
                    </button>
                </header>

                <form onSubmit={handleSubmit}>
                    <div className="sales-modal__body">
                        <div className="sales-modal__warning">
                            <AlertTriangle size={20} />

                            <p>
                                Esta acción eliminará la venta seleccionada.
                                Necesitas autorización para continuar.
                            </p>
                        </div>

                        <div className="sales-delete-info">
                            <span>Venta seleccionada</span>
                            <strong>
                                {sale.sale_number || sale.id}
                            </strong>
                        </div>

                        <label className="sales-pin-label" htmlFor="sale-delete-pin">
                            PIN de autorización
                        </label>

                        <div className="sales-pin-wrapper">
                            <LockKeyhole size={19} />

                            <input
                                id="sale-delete-pin"
                                type="password"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                minLength={6}
                                pattern="[0-9]{6}"
                                placeholder="••••••"
                                className="sales-modal__pin"
                                value={pin}
                                onChange={(event) =>
                                    setPin(
                                        event.target.value
                                            .replace(/\D/g, '')
                                            .slice(0, 6)
                                    )
                                }
                                required
                                autoFocus
                            />
                        </div>

                        <p className="sales-pin-hint">
                            Ingresa los seis dígitos de tu PIN.
                        </p>

                        {error && (
                            <p className="sales-modal__error" role="alert">
                                {error}
                            </p>
                        )}
                    </div>

                    <footer className="sales-modal__footer">
                        <button
                            type="button"
                            className="sales-button sales-button--secondary"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="sales-button sales-button--danger"
                            disabled={!validLength || loading}
                        >
                            {loading ? 'Validando...' : 'Confirmar eliminación'}
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
}