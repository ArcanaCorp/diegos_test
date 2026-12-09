import DashboardShell from "@/components/layout/DashboardShell";
import { AuthProvider } from "@/context/AuthContext";
import { requireRole } from "@/features/auth/services/authorization.service";

export default async function DashboardLayout ({ children }) {

    const { user, profile } = await requireRole([
        'admin',
        'ventas',
    ]);

    return (
        <AuthProvider user={user} profile={profile}>
            <DashboardShell profile={profile}>
                {children}
            </DashboardShell>
        </AuthProvider>
    )
}