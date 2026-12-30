# Manual de uso

## Preparar tu computador

Solo la primera vez. Necesitas [Node](https://nodejs.org) 22.23.4 o superior y Git.

```bash
git clone https://github.com/r1nzleer/r1nzleer.github.io.git
cd r1nzleer.github.io
npm install
```

## Escribir un post

1. Crea el borrador. Sale de la [plantilla](plantilla.md), con el título y la fecha de hoy.

   ```bash
   npm run nuevo -- "Título del post"
   ```

2. Abre el `index.md` que te indica el comando y escribe.
3. Mira cómo va quedando. Los borradores solo se ven aquí, nunca en el sitio publicado.

   ```bash
   npm run dev
   ```

   Abre la dirección que aparece en la terminal, normalmente <http://localhost:4321>.
4. Cuando esté listo, cambia `borrador: true` por `borrador: false`.
5. Publícalo como explica [Commits y actualizaciones](commits-y-actualizaciones.md).

El repositorio es público: un borrador no aparece en el blog, pero si lo subes a GitHub cualquiera puede leerlo ahí.

### Los datos de arriba

| Campo | Qué es |
| --- | --- |
| `title` | El título, entre comillas. |
| `date` | La fecha, como `2026-01-31`. Ordena la lista de posts. |
| `tema` | `personal`, `ciberseguridad` u `otros`. |
| `resumen` | La frase que aparece bajo el título. |
| `tags` | Palabras que ayudan al buscador, como `["linux", "docker"]`. Puede quedar vacío: `[]`. |
| `borrador` | `true` lo esconde del sitio y `false` lo publica. |

### La dirección del post

Sale del nombre de la carpeta, sin la fecha. La carpeta `2026-01-31-mi-viaje` se publica en `/posts/mi-viaje/`. Puedes cambiar el título cuando quieras, pero si cambias el nombre de la carpeta se rompen los enlaces que ya compartiste.

### Imágenes

Guárdalas en la carpeta del post y escribe `![Qué se ve en la imagen](./foto.png)`. El sitio las optimiza al publicarse.

Las fotos de celular pueden traer guardada la ubicación donde las tomaste. El sitio publicado no la conserva, pero el archivo original sí queda en el repositorio. Quítala de todas las imágenes antes de subirlas:

```bash
npm run limpiar
```

## Editar o borrar un post

Para editarlo, cambia su `index.md`. Para borrarlo, elimina su carpeta completa. En ambos casos publica el cambio después.

## Cambiar otras partes

| Quiero cambiar | Archivo |
| --- | --- |
| Nombre, descripción, temas o enlace a GitHub | `src/sitio.ts` |
| La frase y la bienvenida de la portada | `src/pages/index.astro` |
| Acerca de mí | `src/pages/about.astro` |
| Colores, con la luz prendida y apagada | el comienzo de `src/styles/global.css` |
| El menú y el pie de página | `src/layouts/Base.astro` |
| La imagen de la portada | `src/assets/avatar.jpg` |

Si cambias la imagen de la portada, vuelve a crear la fotocopia con `node scripts/retrato.mjs`.

Si agregas un tema en `src/sitio.ts`, agrégalo también en la lista `tema` de `src/content.config.ts`.
