import { db } from '@/libs/supabase';

export const dashboardService = {
    async getOverview() {
        const { data, error } = await db.rpc('get_admin_dashboard');

        if (error) {
            console.error('[DASHBOARD] RPC error:', error);
            throw new Error(error.message || 'No se pudo cargar el dashboard.');
        }

        if (!data || typeof data !== 'object') {
            throw new Error('La respuesta del dashboard no es válida.');
        }

        return {
            kpis: data.kpis ?? {},
            salesChart: data.sales_chart ?? [],
            recentActivity: data.recent_activity ?? [],
            lowStockProducts: data.low_stock_products ?? [],
        };
    },
};