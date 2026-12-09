import { Download } from 'lucide-react';

export default function SalesHeader({ onExport, exporting = false }) {
    return (
        <header className="sales-overview__header">
            <div>
                <h1 className="sales-overview__title">Ventas</h1>
                <p className="sales-overview__description">
                    Consulta, administra y supervisa todas las ventas.
                </p>
            </div>

            <div className="sales-header__actions">
                <button
                    type="button"
                    className="sales-button sales-button--secondary"
                    onClick={onExport}
                    disabled={!onExport || exporting}
                >
                    <Download size={16} />
                    {exporting ? 'Exportando...' : 'Exportar'}
                </button>
            </div>
        </header>
    );
}
