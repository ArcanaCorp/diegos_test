import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SalesPagination({
    page = 1,
    pageSize = 10,
    total = 0,
    onPageChange,
}) {
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);

    return (
        <footer className="sales-pagination">
            <span className="sales-pagination__info">
                Mostrando {from}–{to} de {total} ventas
            </span>

            <div className="sales-pagination__controls">
                <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => onPageChange(page - 1)}
                    aria-label="Página anterior"
                >
                    <ChevronLeft size={17} />
                </button>

                <span>
                    Página <strong>{page}</strong> de {totalPages}
                </span>

                <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => onPageChange(page + 1)}
                    aria-label="Página siguiente"
                >
                    <ChevronRight size={17} />
                </button>
            </div>
        </footer>
    );
}