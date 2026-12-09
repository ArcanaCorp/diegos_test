# Auditoría técnica — Diego's ERP v2

## Estado revisado

- Repositorio: `ArcanaCorp/diegos_test`
- Rama base: `main`
- Rama de trabajo: `refactor/v2-foundation`
- Stack detectado: Next.js 16.5.1, React 19.3.1, JavaScript, Supabase SSR/JS, CSS propio.
- El commit más reciente de `main` (`db`) incorporó snapshots de esquema y metadatos de Supabase. El commit de aplicación contiene el esqueleto del panel, autenticación, dashboard y vista inicial de ventas.

## Arquitectura existente

- `src/app`: rutas App Router.
- `src/components`: componentes de interfaz y layout compartidos.
- `src/config`: navegación.
- `src/context`: contexto de autenticación.
- `src/features/admin/dashboard`: dashboard administrativo.
- `src/features/admin/sales`: vista administrativa de ventas.
- `src/features/auth`: login, perfil y autorización.
- `src/libs`: clientes Supabase browser/server.
- `src/providers`: proveedores globales.
- `src/styles`: tokens, estilos base y componentes.
- `src/db`: exportaciones de referencia del esquema; no son código de ejecución ni migraciones.

## Contrato de datos confirmado para ventas

### `sales`

- `id` UUID
- `company_id` UUID
- `store_id` UUID
- `user_id` UUID
- `customer_name`, `customer_whatsapp`, `customer_dni`
- `payment_method_id` UUID nullable
- `subtotal`, `total` numeric
- `status`: `pending`, `completed`, `cancelled`
- `payment_type`: `full`, `partial`
- `code` unique
- `created_at`, `updated_at`

### Detalles y pagos

- `sale_items`: `sale_id`, `product_id`, `product_sku`, `product_name`, `quantity`, `unit_price`, `subtotal`, `cost_price`.
- `sale_payments`: `sale_id`, `payment_method_id`, `amount`, `created_at`.
- `stores` contiene `name`; `profiles` contiene `full_name`; `payment_methods` contiene `name`.
- La venta tiene FK explícitas a tienda, perfil vendedor y método de pago. Los detalles y pagos tienen FK a venta.

### RPCs relevantes

- `get_my_company_id()` devuelve UUID de la empresa del perfil autenticado.
- `get_admin_dashboard()` entrega KPIs, gráfico, actividad y stock bajo.
- `register_sale(...)` valida empresa, tienda, usuario, productos y pagos; registra venta, detalles, pagos, descuenta stock y crea movimientos de inventario.
- `generate_sale_code()` genera códigos `VTA-xxxxxx` antes del INSERT.
- No se encontró RPC para listar/paginar ventas administrativas, validar PIN ni eliminar ventas con autorización.

## Hallazgos que deben resolverse antes de conectar ventas

### Crítico — RLS de lectura

Las políticas actuales de `sales`, `sale_items` y `sale_payments` permiten SELECT a cualquier usuario autenticado (`using_expression = true`). El filtro `company_id` en el frontend no es una frontera de seguridad. Debe sustituirse por políticas que validen empresa y, para el rol `ventas`, tienda asignada.

Las políticas actuales de INSERT de ventas y sus hijos también validan principalmente el rol, no que la empresa/venta pertenezca al usuario. El flujo normal debe pasar por `register_sale`; las escrituras directas deben cerrarse o limitarse correctamente.

### Crítico — eliminación de ventas

No hay PIN, tabla de credenciales ni RPC de verificación en el snapshot actual. Las FK de `sale_items` y `sale_payments` hacia `sales` no declaran ON DELETE CASCADE. Además, `register_sale` descuenta inventario y registra `inventory_movements` con razón `sale`; borrar físicamente la venta sin una operación transaccional de reversión dejaría el inventario y la auditoría inconsistentes.

Recomendación: convertir la acción en una anulación transaccional autorizada (PIN verificado en servidor, rol admin, misma empresa, bloqueo de la venta, reversión exacta de stock, registro en `audit_logs` y cambio de estado a `cancelled`). No implementar un DELETE directo desde el navegador.

### Crítico — RPCs SECURITY DEFINER con identidad recibida por parámetro

`get_sales_dashboard(p_user_id)` y `get_sales_pos(p_user_id)` son SECURITY DEFINER y consultan el perfil indicado por `p_user_id`; no se observó una comprobación de que ese UUID sea igual a `auth.uid()`. Deben derivar el usuario desde la sesión o rechazar parámetros que no coincidan.

### Alto — fechas y zona horaria

`get_admin_dashboard()` obtiene el día de `America/Lima`, pero compara `created_at` (timestamptz) con límites timestamp sin zona. Debe construir límites timestamptz explícitos con `AT TIME ZONE 'America/Lima'` para evitar dependencia de la zona horaria de la sesión de PostgreSQL.

### Alto — índices para historial

El historial requiere filtrar por empresa y ordenar por fecha. Verificar/añadir índices adecuados, especialmente `sales(company_id, created_at DESC)`, y revisar índices en `sale_items(sale_id)` y `sale_payments(sale_id)`. El snapshot de índices consultado no muestra índices secundarios de ventas.

### Medio — vista administrativa actual

- `SalesOverview` es todavía un stub: usa array vacío, métricas fijas, sin hook ni servicio.
- Los filtros y paginación solo cambian estado local; no consultan Supabase.
- Exportación es placeholder.
- El modal de detalle espera `items` y `payments`, pero no los consulta.
- El modal de PIN solo valida longitud en cliente y muestra mensaje placeholder.
- Los estilos del modal están divididos entre `sales-modals.css` y `sales-modal.css`; ambos deben importarse o consolidarse.
- Mantener la vista administrativa en `features/admin/sales`, separada del POS.

## Organización objetivo recomendada

```text
src/
  app/
  components/
    layout/
    ui/
  config/
  context/
  features/
    admin/
      dashboard/
        components/
        hooks/
        services/
        helpers/
        styles/
      sales/
        components/
        hooks/
        services/
        helpers/
        styles/
    auth/
      components/
      helpers/
      services/
      styles/
    sales-pos/                 # flujo de caja/POS, separado del historial admin
  libs/
    supabase/
      browser.js
      server.js
  shared/
    constants/
    helpers/
    utils/
      date/
      format/
  styles/
    base/
    components/
    tokens/

database/
  reference/                    # snapshots exportados, no migraciones ejecutables
  migrations/                   # cambios SQL versionados y aplicables
```

## Orden de implementación recomendado

1. Corregir RLS y funciones SECURITY DEFINER antes de exponer el historial.
2. Versionar migraciones SQL; conservar los snapshots como referencia.
3. Extraer utilidades compartidas de fechas Lima, moneda, formatos y errores.
4. Crear `admin-sales.service.js` con relaciones reales, filtros server-side, conteo exacto y paginación de 10.
5. Crear `useAdminSales.js` para estado de filtros, carga, detalle, paginación y exportación.
6. Implementar modal de detalle con `sale_items`, `sale_payments`, tienda, vendedor y métodos de pago.
7. Implementar anulación protegida por PIN mediante función transaccional y auditoría.
8. Ejecutar lint/build y pruebas de flujos admin/ventas.

## Regla de implementación

El esquema de `src/db/db.sql` y las exportaciones JSON son la referencia estructural disponible en este repositorio. Antes de aplicar migraciones a Supabase debe compararse el snapshot con el estado real de la base de datos. Nunca ejecutar el snapshot completo como migración.
