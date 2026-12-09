import { BoxesLinked, LayoutGrid, ListTodo, Package, Settings, ShoppingCart, Store, UsersRoundCollaboration } from "lucide-react";

export const NAVIGATION = {
    admin: [
        { path: "/dashboard", label: "Dashboard", icon: LayoutGrid },
        { path: "/dashboard/sales", label: "Ventas", icon: ShoppingCart },
        { path: "/dashboard/products", label: "Productos", icon: ListTodo },
        { path: "/dashboard/inventary", label: "Almacén", icon: Package },
        { path: "/dashboard/produccion", label: "Producción", icon: BoxesLinked },
        { path: "/dashboard/store", label: "Tiendas", icon: Store },
        { path: "/dashboard/suppliers", label: "Proveedores", icon: UsersRoundCollaboration },
        { path: "/dashboard/settings", label: "Configuración", icon: Settings },
    ],
    ventas: [
        { path: "/dashboard", label: "Dashboard", icon: LayoutGrid },
        { path: "/dashboard/pos", label: "Ventas", icon: ShoppingCart },
        { path: "/dashboard/showcases", label: "Vitrina", icon: ListTodo },
    ],
};

export function getNavigation(role) {
    return NAVIGATION[role] || [];
}