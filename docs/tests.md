# Tests del front

| Archivo | Tipo | Herramientas | Qué prueba |
|---|---|---|---|
| `src/components/starRating/StarRating.test.tsx` | Unitario de componente | Vitest y Testing Library | Las estrellas de puntuación: cómo se pintan, qué valores se pueden elegir y que no se puedan tocar si son de solo lectura. |
| `e2e/review.spec.ts` | End-to-end | Playwright | Un usuario se registra, busca una canción, la reseña y ve su reseña después de recargar la página. |

Los comandos se corren desde la carpeta del repositorio de front, después de `pnpm install`.

## Test de componente

```bash
pnpm test
```

## Test end-to-end

Usa el front, el back, la base MySQL y la API de Deezer reales. Necesita:

- los dos repositorios [instalados](instalacion.md) en la misma carpeta, con el de back llamado `dsw-back`;
- la base prendida;
- conexión a internet;
- el navegador de Playwright, que se instala una sola vez:

```bash
pnpm exec playwright install chromium
```

Para correrlo:

```bash
pnpm test:e2e
```

No hace falta levantar nada más: el test inicia el back y el front en otros puertos (3001 y 5174) y los apaga al terminar. Usa una base propia, `dsw_e2e`, que se crea sola. La base de desarrollo no se toca.
