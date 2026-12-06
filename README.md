# VoltLogic Web

## Requisitos
- Node.js 20 o superior
- npm

## Ejecutar en desarrollo
```bash
npm install
npm run dev
```
Vite mostrará la dirección local, normalmente http://localhost:5173.

## Compilar
```bash
npm run build
npm run preview
```

## Estructura
- `src/components/layout`: navegación y pie de página.
- `src/components/sections`: secciones de la página principal.
- `src/components/products`: tarjetas del catálogo.
- `src/context`: estado de sesión de demostración.
- `src/data`: datos iniciales del catálogo.
- `src/pages`: páginas principales.
- `src/styles`: hojas de estilos separadas.

## Importante sobre el login
El login actual es únicamente una maqueta funcional de frontend. No verifica contraseñas: acepta cualquier correo y contraseña no vacíos y guarda una sesión de demostración en localStorage. No debe publicarse como autenticación real. En la siguiente etapa se conectará a una API (Node.js/Express) que validará credenciales de forma segura y consultará PostgreSQL.
    