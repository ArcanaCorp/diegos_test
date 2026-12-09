import DashboardOverview from "@/features/admin/dashboard/components/DashboardOverview";
import { requireRole } from "@/features/auth/services/authorization.service";

export default async function Page () {
    
    await requireRole(['admin']);
    
    return <DashboardOverview/>;
}