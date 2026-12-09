'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { toast } from 'sonner';

import { db } from '@/libs/supabase';
import DashboardNavigation from './DashboardNavigation';
import Button from '@/components/ui/Button';

import '@/features/dashboard/styles/shell.css';

export default function DashboardShell({ profile, children }) {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [collapsed, setCollapsed] = useState(true);

    const handleLogout = async () => {
        if (loading) return;

        setLoading(true);

        try {
            const { error } = await db.auth.signOut();

            if (error) throw error;

            toast.success('Sesión cerrada correctamente');

            router.replace('/');
            router.refresh();

        } catch (error) {
            console.error('Error cerrando sesión:', error);

            toast.error('No fue posible cerrar la sesión.');

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-layout">

            <aside className={`dashboard-sidebar ${collapsed ? 'is-collapsed' : ''}`}>

                <div className="dashboard-sidebar__header">
                    {!collapsed && ( <img src="/logo.png" alt="Diego's" width="130"/> )}
                    <button type="button" onClick={() => setCollapsed(!collapsed)} aria-label="Colapsar">{collapsed ? <PanelLeftOpen size={20}/> : <PanelLeftClose size={20}/>}</button>
                </div>

                <DashboardNavigation role={profile.role} />

                <div className="dashboard-sidebar__footer">
                    <div className="dashboard-user">
                        <strong>{profile.full_name}</strong>
                        <span>{profile.role === 'admin' ? 'Administrador' : 'Ventas'}</span>
                    </div>
                    <Button variant={'secondary'} fullWidth iconLeft={<LogOut size={18} />} iconOnly={collapsed} loading={loading} onClick={handleLogout}>{collapsed ? <LogOut size={18} /> : 'Cerrar sesión'}</Button>
                </div>

            </aside>

            <main className="dashboard-main">
                {children}
            </main>

        </div>
    );
}