'use client';

import { CalendarDays, Search, X } from 'lucide-react';

const DATE_FILTERS = [
    { value: 'all', label: 'Todas' },
    { value: 'today', label: 'Hoy' },
    { value: 'yesterday', label: 'Ayer' },
    { value: 'week', label: 'Esta semana' },
    { value: 'month', label: 'Este mes' },
    { value: 'custom', label: 'Personalizado' },
];

export default function SalesFilters({
    search,
    onSearchChange,
    dateFilter,
    onDateFilterChange,
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
}) {
    return (
        <section className="sales-filters">
            <div className="sales-filters__dates">
                {DATE_FILTERS.map((filter) => (
                    <button
                        key={filter.value}
                        type="button"
                        className={`sales-filter-chip ${
                            dateFilter === filter.value
                                ? 'sales-filter-chip--active'
                                : ''
                        }`}
                        onClick={() => onDateFilterChange(filter.value)}
                    >
                        {filter.value === 'custom' && (
                            <CalendarDays size={14} />
                        )}
                        {filter.label}
                    </button>
                ))}
            </div>

            {dateFilter === 'custom' && (
                <div className="sales-filters__range">
                    <label>
                        Desde
                        <input
                            type="date"
                            value={startDate}
                            onChange={(event) =>
                                onStartDateChange(event.target.value)
                            }
                        />
                    </label>

                    <label>
                        Hasta
                        <input
                            type="date"
                            value={endDate}
                            onChange={(event) =>
                                onEndDateChange(event.target.value)
                            }
                        />
                    </label>
                </div>
            )}

            <div className="sales-filters__search">
                <Search size={17} />

                <input
                    type="search"
                    placeholder="Buscar por cliente o número de venta..."
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                />

                {search && (
                    <button
                        type="button"
                        aria-label="Limpiar búsqueda"
                        onClick={() => onSearchChange('')}
                    >
                        <X size={16} />
                    </button>
                )}
            </div>
        </section>
    );
}