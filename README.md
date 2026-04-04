# OPUS Web

Base frontend en React + Vite con una arquitectura modular orientada a escalabilidad.

## Scripts

- `npm run dev`: entorno local de desarrollo.
- `npm run build`: build de producción.
- `npm run lint`: validación estática con ESLint.
- `npm run preview`: vista previa del build.

## Arquitectura

La estructura del proyecto sigue capas de responsabilidad para reducir acoplamiento:

- `app`: bootstrap, router y providers globales.
- `pages`: composición por rutas.
- `widgets`: bloques de UI de alto nivel.
- `features`: casos de uso de negocio.
- `entities`: modelos y lógica de dominio.
- `shared`: utilidades y componentes reutilizables.

Más detalle en [`ARCHITECTURE.md`](./ARCHITECTURE.md).
