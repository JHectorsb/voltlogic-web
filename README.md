# VoltLogic Web

Proyecto frontend de VoltLogic S.A. de C.V. desarrollado con React, Vite y React Router.

## Ejecutar
```bash
npm install
npm run dev
```

## Compilar
```bash
npm run build
```

## Estructura
- `src/components/layout`: navegación y pie de página.
- `src/components/sections`: portada, servicios y presentación de la empresa.
- `src/components/products`: tarjetas del catálogo.
- `src/context`: estado de sesión de demostración.
- `src/data`: datos del catálogo.
- `src/pages`: páginas.
- `src/styles`: hojas de estilos separadas.

## Nota sobre el acceso
El login es demostrativo y no valida credenciales. La autenticación real se implementará posteriormente mediante una API Node.js/Express y PostgreSQL. No usar esta versión como autenticación de producción.
