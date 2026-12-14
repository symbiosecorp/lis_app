<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Producto

LIS Alaciados vende extensiones de cabello premium. Este repositorio reúne el control interno de inventario y un catálogo para clientes.

- **Inventario interno.** Controlar existencias por variante, registrar entradas, salidas y ajustes, y conservar el historial de movimientos.
- **Compras y proveedores.** Poder rastrear qué se compró, a qué proveedor, cuándo, en qué cantidad y a qué costo unitario. Conservar el costo de cada compra para que los cambios de precio del proveedor no alteren el historial.
- **Utilidad.** Relacionar el ingreso de una venta con el costo de las unidades vendidas. Documentar qué costos incluye el cálculo y cómo se asignan cuando hay compras a distintos precios.
- **Catálogo público.** Cualquier visitante puede consultar las extensiones publicadas sin iniciar sesión. Mostrar fotos, descripciones y opciones como tono y largo. Definir con el negocio qué datos comerciales se muestran, incluida la disponibilidad.
- **Acceso.** Por ahora hay dos perfiles, admin y cliente. Solo el control de inventario requiere inicio de sesión y está reservado al admin. El perfil cliente puede consultar el catálogo público. Verificar la sesión y el perfil admin en el servidor para cada lectura o cambio protegido. Excluir costos, utilidades y datos internos de proveedores de las respuestas del catálogo.

## Trabajo en el repositorio

- Usar `pnpm` e instalar dependencias con `pnpm install`. Ejecutar `pnpm dev` para desarrollo y `pnpm lint` para revisar cambios de código. Ejecutar `pnpm build` cuando el cambio pueda afectar la compilación.
- Seguir la estructura existente de Next.js App Router, TypeScript, Tailwind CSS y componentes de `components/ui`.
- Para cambios de UI, revisar primero los componentes existentes. Usar el MCP de shadcn cuando ayude a buscar o instalar componentes, reutilizar los del proyecto o adaptar componentes base al diseño de la app.
- Usar herramientas MCP o skills, como Playwright, cuando ayuden a depurar o verificar un cambio. Antes de instalar una herramienta MCP o una skill, avisar al usuario qué se instalará y por qué hace falta. Si ya está disponible, usarla directamente cuando corresponda.
- Buscar la guía de la versión instalada en `node_modules/next/dist/docs/llms.txt`. Para cambios que afecten rutas o páginas, verificar el flujo con `pnpm dev` y usar Next DevTools para consultar errores o problemas de compilación cuando esté disponible. El servidor de desarrollo también expone `/_next/mcp` para clientes que se conecten directamente.
- Mantener estas instrucciones compartidas entre Codex y Claude Code. Registrar aquí las decisiones de producto o arquitectura que afecten el trabajo futuro una vez acordadas.
