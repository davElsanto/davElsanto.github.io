# Portafolio

Portafolio de una sola página (SvelteKit + shadcn-svelte, `adapter-static`), publicado en GitHub Pages.

## Estructura

- `portafolio/`: proyecto SvelteKit (código, contenido y recursos estáticos).
- `.github/workflows/deploy.yml`: despliegue automático a GitHub Pages.
- `docs/`: documentación de diseño y planes.

## Desarrollo local

```bash
cd portafolio
npm install
npm run dev
```

Build de producción (salida en `portafolio/build`): `npm run build`.

## Editar el contenido

Todo el contenido está en `portafolio/src/lib/data/profile.ts`: datos personales, experiencia, proyectos, habilidades y el bloque `learning` (lo que estás aprendiendo actualmente). Edita ese archivo; no hace falta tocar los componentes.

## Reemplazar el CV

Sustituye `portafolio/static/cv.pdf` por tu archivo, conservando el mismo nombre.

## Antes de publicar

- [ ] Reemplazar todos los campos de `profile.ts`: nombre, contacto, experiencia (con periodos), especialidades, casos y aprendizaje.
- [ ] Reemplazar `portafolio/static/cv.pdf` por tu CV.
- [ ] Revisar el texto de Contacto (disponibilidad) en `Contact.svelte`.

El despliegue falla mientras queden datos de ejemplo en `profile.ts` (`npm run check:placeholders`).

## Publicar

1. Crea en GitHub un repositorio llamado `usuario.github.io` (reemplaza `usuario` por tu usuario). Se sirve en la raíz del dominio.
2. Sube el código a la rama `main`.
3. En el repositorio: Settings → Pages → Source: **GitHub Actions**.
4. Cada push a `main` ejecuta el workflow y publica el sitio en `https://usuario.github.io`.
