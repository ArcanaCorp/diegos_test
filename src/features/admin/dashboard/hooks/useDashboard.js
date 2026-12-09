'use client';

import { useCallback, useEffect, useState } from 'react';
import { dashboardService } from '../services/dashboard.service';

export function useDashboard() {
    const [data, setData] = useState({
        kpis: null,
        salesChart: [],
        recentActivity: [],
        lowStockProducts: [],
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await dashboardService.getOverview();

            setData(result);
        } catch (err) {
            console.error('[DASHBOARD] Error:', err);
            setError(err.message || 'Ocurrió un error al cargar el dashboard.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    return {
        ...data,
        loading,
        error,
        refresh: fetchDashboard,
    };
}