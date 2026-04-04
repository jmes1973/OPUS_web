# Arquitectura de referencia

## Objetivo

Permitir cambios por módulo sin propagar roturas al resto del sistema.

## Capas

Orden permitido de dependencias:

`pages -> widgets -> features -> entities -> shared`

Regla: una capa no puede importar de una capa superior.

## Estructura

```text
src/
  app/
  shared/
  entities/
  features/
  widgets/
  pages/
```

## Convenciones

1. Cada módulo puede exponer una API pública mediante `index.js`.
2. Integraciones externas (HTTP, storage, SDK) deben vivir en `api/` o `shared/lib/http`.
3. Lógica de negocio en `model/`, nunca embebida en componentes de UI.
4. Mantener componentes presentacionales desacoplados de side-effects.

## Alias

Aliases definidos en Vite y jsconfig:

- `@app/*`
- `@shared/*`
- `@entities/*`
- `@features/*`
- `@widgets/*`
- `@pages/*`
