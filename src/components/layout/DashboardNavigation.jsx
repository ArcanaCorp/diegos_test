'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { getNavigation } from '@/config/navigation';

export default function DashboardNavigation({ role }) {
    
    const pathname = usePathname();
    const navigation = getNavigation(role);

    return (
        <nav className="dashboard-navigation">
            {navigation.map((item) => {
                const Icon = item.icon;

                const active = item.path === '/dashboard' ? pathname === item.path : pathname === item.path || pathname.startsWith(`${item.path}/`);

                return (
                    <Link key={item.path} href={item.path} className={`dashboard-navigation__item ${active ? 'is-active' : ''}`} data-tooltip={item.label} aria-current={active ? 'page' : undefined}>
                        <Icon size={18} />
                        <span data-label>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}