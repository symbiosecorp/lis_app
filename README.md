# LIS Alaciados

Aplicación para gestionar el inventario de extensiones de cabello premium de LIS Alaciados y mostrar su catálogo a clientes.

## Alcance inicial

- Controlar existencias por variante y consultar su historial de entradas, salidas y ajustes.
- Registrar compras, proveedores y costos unitarios para rastrear el origen de las existencias.
- Consultar la utilidad de las ventas a partir del precio de venta y el costo de las extensiones vendidas.
- Publicar un catálogo con fotos, descripciones y variantes de las extensiones, accesible sin iniciar sesión.
- Manejar dos perfiles, admin y cliente. Solo el control de inventario requiere inicio de sesión y está reservado al admin. El cliente puede consultar el catálogo público.

El repositorio contiene la base de Next.js. El inventario, el catálogo y el inicio de sesión están pendientes de implementación.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

Abre [localhost:3000](http://localhost:3000) para ver la app. Usa `pnpm lint` para revisar el código y `pnpm build` para comprobar la compilación.

Las instrucciones de trabajo para Codex y Claude Code están en [AGENTS.md](AGENTS.md).

### Next DevTools

Con `pnpm dev` en marcha, Next DevTools permite consultar rutas, errores y problemas de compilación. Claude Code usa la configuración del repositorio en [`.mcp.json`](.mcp.json). Para registrar el mismo servidor en Codex CLI, ejecuta `codex mcp add next-devtools -- npx -y next-devtools-mcp@latest` una vez y abre una sesión nueva. El comando registra el servidor en la configuración de usuario de Codex.
