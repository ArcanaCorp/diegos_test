'use client';

import { useState } from 'react';

import SalesHeader from '../components/SalesHeader';
import SalesFilters from '../components/SalesFilters';
import SalesTable from '../components/SalesTable';
import SalesPagination from '../components/SalesPagination';
import SaleDetailsModal from '../components/SaleDetailsModal';
import DeleteSaleModal from '../components/DeleteSaleModal';

import '../styles/sales-overview.css';
import '../styles/sales-table.css';
import '../styles/sales-modals.css';
import '../styles/sales-modal.css';

const PAGE_SIZE = 10;

export default function SalesOverview() {
    const [sales] = useState([]);
    const [loading] = useState(false);

    const [search, setSearch] = useState('');
    const [dateFilter, setDateFilter] = useState('all');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [page, setPage] = useState(1);

    const [selectedSale, setSelectedSale] = useState(null);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    const [exporting] = useState(false);
    const [deleting] = useState(false);

    const total = sales.length;

    function handleSearchChange(value) {
        setSearch(value);
        setPage(1);
    }

    function handleDateFilterChange(value) {
        setDateFilter(value);
        setPage(1);
    }

    function handleView(sale) {
        setSelectedSale(sale);
        setDetailsOpen(true);
    }

    function handleDelete(sale) {
        setSelectedSale(sale);
        setDeleteError('');
        setDeleteOpen(true);
    }

    function closeDetails() {
        setDetailsOpen(false);
        setSelectedSale(null);
    }

    function closeDelete() {
        if (deleting) return;

        setDeleteOpen(false);
        setSelectedSale(null);
        setDeleteError('');
    }

    function handleDeleteConfirm() {
        setDeleteError(
            'La autorización y eliminación se habilitarán al conectar el servicio seguro del servidor.'
        );
    }

    function handleExport() {
        // Se conectará a la exportación de todos los resultados filtrados.
    }

    return (
        <main className="sales-overview">
            <SalesHeader
                onExport={handleExport}
                exporting={exporting}
            />

            <section className="sales-overview__content">
                <div className="sales-overview__metrics">
                    <article className="sales-overview__metric">
                        <span className="sales-overview__metric-label">
                            Ventas registradas
                        </span>

                        <strong className="sales-overview__metric-value">
                            {total}
                        </strong>
                    </article>

                    <article className="sales-overview__metric">
                        <span className="sales-overview__metric-label">
                            Importe total
                        </span>

                        <strong className="sales-overview__metric-value">
                            S/ 0.00
                        </strong>
                    </article>
                </div>

                <SalesFilters
                    search={search}
                    onSearchChange={handleSearchChange}
                    dateFilter={dateFilter}
                    onDateFilterChange={handleDateFilterChange}
                    startDate={startDate}
                    endDate={endDate}
                    onStartDateChange={setStartDate}
                    onEndDateChange={setEndDate}
                />

                <SalesTable
                    sales={sales}
                    loading={loading}
                    onView={handleView}
                    onDelete={handleDelete}
                />

                <SalesPagination
                    page={page}
                    pageSize={PAGE_SIZE}
                    total={total}
                    onPageChange={setPage}
                />
            </section>

            <SaleDetailsModal
                open={detailsOpen}
                sale={selectedSale}
                onClose={closeDetails}
            />

            <DeleteSaleModal
                open={deleteOpen}
                sale={selectedSale}
                loading={deleting}
                error={deleteError}
                onClose={closeDelete}
                onConfirm={handleDeleteConfirm}
            />
        </main>
    );
}
