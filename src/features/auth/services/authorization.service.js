import 'server-only';

import { redirect } from 'next/navigation';
import { getCurrentProfile } from './profile.service';

export async function requireRole(allowedRoles = []) {
    const { user, profile } = await getCurrentProfile();

    if (!user) {
        redirect('/');
    }

    if (!profile || !profile.is_active) {
        redirect('/');
    }

    const validRoles = ['admin', 'ventas'];

    if (!validRoles.includes(profile.role)) {
        redirect('/');
    }

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(profile.role)
    ) {
        redirect('/dashboard');
    }

    return { user, profile };
}