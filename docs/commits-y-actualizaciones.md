# Commits y actualizaciones

## Publicar un cambio

Todo lo que llega a la rama `master` se publica solo, normalmente en un par de minutos.

```bash
git pull
npm run build
git status
git add src/content/posts/2026-01-31-mi-viaje
git commit -m "post: mi viaje"
git push
```

`npm run build` revisa que todo esté en orden. Si falla, corrige lo que indica antes de seguir. `git status` te muestra qué cambió, para que agregues solo lo que quieres publicar.

El avance se ve en la pestaña **Actions** del repositorio. Si algo falla ahí, el sitio sigue mostrando la última versión buena.

## Mensajes de commit

Una línea corta, con el tipo de cambio al comienzo:

| Tipo | Cuándo | Ejemplo |
| --- | --- | --- |
| `post` | Un post nuevo | `post: cómo aprendí a cocinar` |
| `edición` | Cambios en un post publicado | `edición: corrige un comando en Docker` |
| `diseño` | Colores, letras o páginas | `diseño: agranda el texto en celular` |
| `arreglo` | Algo que no funcionaba | `arreglo: enlace roto en Acerca de mí` |
| `mantención` | Dependencias y configuración | `mantención: actualiza Astro` |

Mejor un commit por cada cambio: así es más fácil deshacer uno sin tocar el resto.

## Cambios grandes

Para probar algo sin publicarlo, usa una rama y abre un pull request. GitHub comprueba que el sitio se pueda construir, y se publica recién cuando lo unes a `master`.

```bash
git switch -c nuevo-menu
git push -u origin nuevo-menu
```

## Deshacer un cambio publicado

```bash
git log --oneline
git revert CODIGO_DEL_COMMIT
git push
```

Esto crea un commit nuevo que anula el anterior. El contenido anulado sigue visible en el historial, así que no sirve para borrar algo privado.

## Actualizar Astro y las dependencias

Cada un par de meses, o cuando GitHub avise de un problema de seguridad:

```bash
npx @astrojs/upgrade
npm update
npm run build
npm run preview
```

Revisa la portada y un par de posts en la dirección que muestra `npm run preview`. Si todo se ve bien:

```bash
git add package.json package-lock.json
git commit -m "mantención: actualiza dependencias"
git push
```

No uses `npm audit fix --force`: puede instalar una versión antigua de Astro para quitar un aviso.

Si algo se rompió, vuelve atrás con `git restore package.json package-lock.json` y `npm install`.

## Cuidar tus datos personales

Los commits muestran el nombre y el correo configurados en Git, y el repositorio es público. Para no mostrar tu correo, usa la dirección privada que GitHub te da en **Settings > Emails**, con la opción **Keep my email addresses private**:

```bash
git config user.name "r1nzleer"
git config user.email "TU_DIRECCION_PRIVADA@users.noreply.github.com"
```

Antes de cada commit, revisa también que las capturas no muestren correos, nombres ni claves, y ejecuta `npm run limpiar` si agregaste fotos.
