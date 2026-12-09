import SalesOverview from '@/features/admin/sales/views/SalesOverview';
import { requireRole } from '@/features/auth/services/authorization.service';

export default async function SalesPage() {

    await requireRole(['admin']);

    return <SalesOverview />;
}