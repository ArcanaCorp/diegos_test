'use client';

import {
    Banknote,
    ShoppingBag,
    TrendingUp,
    Package,
    ArrowUpRight,
    ArrowDownRight,
    Receipt,
    Clock3,
    AlertTriangle,
    ChartNoAxesCombined,
    RefreshCw,
} from 'lucide-react';

import '@/features/admin/dashboard/styles/dashboard.css';

import { useDashboard } from '../hooks/useDashboard';
import DashboardSkeleton from './DashboardSkeleton';
import SalesChart from './SalesChart';

import Button from '@/components/ui/Button';

import {
    formatCurrency,
    formatPercentage,
    formatDate,
    normalizeSalesChart,
    normalizeRecentActivity,
    normalizeLowStock,
} from '../helpers/dashboard.helper';

function MetricCard({ metric }) {
    const Icon = metric.icon;

    const isPositive = metric.change > 0;
    const isNegative = metric.change < 0;

    return (
        <article className="dashboard-metric">
            <div className="dashboard-metric__top">
                <span>{metric.title}</span>

                <div className={`dashboard-metric__icon dashboard-metric__icon--${metric.type}`}>
                    <Icon size={19} strokeWidth={1.8} />
                </div>
            </div>

            <strong className="dashboard-metric__value">
                {metric.value}
            </strong>

            <div
                className={`dashboard-metric__comparison ${
                    isPositive
                        ? 'dashboard-metric__comparison--positive'
                        : isNegative
                            ? 'dashboard-metric__comparison--negative'
                            : ''
                }`}
            >
                {isPositive && <ArrowUpRight size={15} />}
                {isNegative && <ArrowDownRight size={15} />}

                {metric.comparison}
            </div>
        </article>
    );
}

function RecentActivity({ activities = [] }) {
    return (
        <section className="dashboard-panel">
            <div className="dashboard-panel__header">
                <div>
                    <h2>Actividad reciente</h2>
                    <p>Últimos movimientos.</p>
                </div>

                <div className="dashboard-panel__header-icon">
                    <Clock3 size={19} />
                </div>
            </div>

            {activities.length > 0 ? (
                <div className="dashboard-activity">
                    {activities.slice(0, 5).map((sale) => (
                        <div
                            className="dashboard-activity__item"
                            key={sale.id}
                        >
                            <div className="dashboard-activity__icon">
                                <Receipt size={18} />
                            </div>

                            <div className="dashboard-activity__info">
                                <strong>Nueva venta</strong>
                                <span>{sale.description}</span>
                                {sale.createdAt && (
                                    <span>{formatDate(sale.createdAt)}</span>
                                )}
                            </div>

                            <strong className="dashboard-activity__amount">
                                {formatCurrency(sale.amount)}
                            </strong>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="dashboard-empty">
                    <div className="dashboard-empty__icon">
                        <Receipt size={24} />
                    </div>
                    <strong>No hay actividad reciente.</strong>
                    <span>Las últimas operaciones aparecerán aquí.</span>
                </div>
            )}
        </section>
    );
}

function LowStock({ products = [] }) {
    return (
        <section className="dashboard-panel">
            <div className="dashboard-panel__header">
                <div>
                    <h2>Productos con stock bajo</h2>
                    <p>Productos que necesitan reposición.</p>
                </div>

                <div className="dashboard-panel__header-icon dashboard-panel__header-icon--warning">
                    <AlertTriangle size={19} />
                </div>
            </div>

            {products.length > 0 ? (
                <div className="dashboard-stock">
                    {products.slice(0, 5).map((product) => (
                        <div
                            className="dashboard-stock__item"
                            key={product.id}
                        >
                            <div className="dashboard-stock__info">
                                <strong>{product.name}</strong>
                                <span>
                                    Stock mínimo: {product.minimumStock}
                                </span>
                            </div>

                            <span className="dashboard-stock__quantity">
                                {product.stock} unidades
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="dashboard-empty">
                    <div className="dashboard-empty__icon">
                        <Package size={24} />
                    </div>

                    <strong>No hay productos con stock bajo.</strong>
                    <span>El inventario no registra alertas de reposición.</span>
                </div>
            )}
        </section>
    );
}

function SalesSummary({ data = [] }) {
    return (
        <section className="dashboard-panel dashboard-sales">
            <div className="dashboard-panel__header">
                <div>
                    <h2>Resumen de ventas</h2>
                    <p>Ventas realizadas durante los últimos días.</p>
                </div>

                <div className="dashboard-panel__header-icon">
                    <ChartNoAxesCombined size={19} />
                </div>
            </div>

            <SalesChart data={data} />
        </section>
    );
}

export default function DashboardOverview() {
    const {
        kpis,
        salesChart,
        recentActivity,
        lowStockProducts,
        loading,
        error,
        refresh,
    } = useDashboard();

    if (loading) return <DashboardSkeleton />;

    if (error) {
        return (
            <main className="admin-dashboard">
                <div className="dashboard-error">
                    <h2>No se pudo cargar el dashboard</h2>
                    <p>{error}</p>

                    <Button
                        variant="outline"
                        onClick={refresh}
                        iconLeft={<RefreshCw size={16} />}
                    >
                        Reintentar
                    </Button>
                </div>
            </main>
        );
    }

    const metrics = [
        {
            title: 'Ventas de hoy',
            value: formatCurrency(kpis?.today_sales),
            comparison: `${formatPercentage(kpis?.today_sales_change)} vs. ayer`,
            change: Number(kpis?.today_sales_change) || 0,
            icon: Banknote,
            type: 'neutral',
        },
        {
            title: 'Pedidos',
            value: Number(kpis?.today_orders) || 0,
            comparison: `${formatPercentage(kpis?.today_orders_change)} vs. ayer`,
            change: Number(kpis?.today_orders_change) || 0,
            icon: ShoppingBag,
            type: 'neutral',
        },
        {
            title: 'Ingresos del mes',
            value: formatCurrency(kpis?.month_sales),
            comparison: `${formatPercentage(kpis?.month_sales_change)} vs. mes anterior`,
            change: Number(kpis?.month_sales_change) || 0,
            icon: TrendingUp,
            type: 'positive',
        },
        {
            title: 'Stock bajo',
            value: Number(kpis?.low_stock_count) || 0,
            comparison: 'Requieren atención',
            change: 0,
            icon: Package,
            type: 'neutral',
        },
    ];

    const chartData = normalizeSalesChart(salesChart);
    const activities = normalizeRecentActivity(recentActivity);
    const stockProducts = normalizeLowStock(lowStockProducts);

    return (
        <main className="admin-dashboard">
            <header className="admin-dashboard__header">
                <div>
                    <span className="admin-dashboard__eyebrow">
                        PANEL DE ADMINISTRACIÓN
                    </span>

                    <h1>Hola, Diego's</h1>

                    <p>
                        Aquí tienes un resumen de lo que está pasando hoy.
                    </p>
                </div>

                <Button
                    variant="icon"
                    iconOnly
                    onClick={refresh}
                    title="Actualizar dashboard"
                >
                    <RefreshCw size={17} />
                </Button>
            </header>

            <section className="dashboard-metrics">
                {metrics.map((metric) => (
                    <MetricCard
                        key={metric.title}
                        metric={metric}
                    />
                ))}
            </section>

            <div className="dashboard-content">
                <div className="dashboard-content__main">
                    <SalesSummary data={chartData} />
                    <LowStock products={stockProducts} />
                </div>

                <aside className="dashboard-content__side">
                    <RecentActivity activities={activities} />
                </aside>
            </div>
        </main>
    );
}