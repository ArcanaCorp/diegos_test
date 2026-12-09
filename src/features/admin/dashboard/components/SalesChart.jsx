'use client';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';

import { Line } from 'react-chartjs-2';
import { formatCurrency } from '../helpers/dashboard.helper';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
);

export default function SalesChart({ data = [] }) {
    const chartData = {
        labels: data.map((item) => item.label),
        datasets: [
            {
                label: 'Ventas',
                data: data.map((item) => item.amount),
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.10)',
                borderWidth: 2.5,
                pointRadius: 3,
                pointHoverRadius: 6,
                pointBackgroundColor: '#2563eb',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                fill: true,
                tension: 0.35,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            intersect: false,
            mode: 'index',
        },
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: '#172033',
                padding: 12,
                displayColors: false,
                callbacks: {
                    label: (context) => formatCurrency(context.parsed.y),
                },
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
                border: {
                    display: false,
                },
                ticks: {
                    color: '#98a2b3',
                    font: {
                        size: 10,
                    },
                },
            },
            y: {
                beginAtZero: true,
                border: {
                    display: false,
                    dash: [4, 4],
                },
                grid: {
                    color: '#f0f2f5',
                },
                ticks: {
                    color: '#98a2b3',
                    font: {
                        size: 10,
                    },
                    callback: (value) => `S/ ${Number(value).toLocaleString('es-PE')}`,
                },
            },
        },
    };

    if (!data.length) {
        return (
            <div className="dashboard-chart-empty">
                <strong>Sin datos para mostrar</strong>
                <span>
                    Todavía no hay ventas registradas para el período consultado.
                </span>
            </div>
        );
    }

    return (
        <div className="dashboard-chart">
            <Line data={chartData} options={options} />
        </div>
    );
}