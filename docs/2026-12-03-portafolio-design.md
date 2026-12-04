# Portafolio personal en GitHub Pages — Diseño

## Intención
Sitio personal publicado en `tuusuario.github.io` que presente al usuario (Analista de Aplicaciones / desarrollador fullstack) ante reclutadores y posibles clientes. Su trabajo está mayormente en repositorios privados (Azure Repos, GitLab), así que el sitio muestra experiencia y casos de trabajo, no repositorios públicos.

## Objetivos
- Transmitir en segundos: rol, especialidades (SAP, C#/.NET, SQL Server, IIS, legacy, Flutter) y cómo contactar.
- Mostrar casos de trabajo (problema → solución → resultado) sin exponer código confidencial.
- Contenido editable desde un único archivo de datos.

## No objetivos
- Blog, formularios con backend, multilenguaje (posibles a futuro).

## Anti-objetivos
- Una sección de "proyectos" vacía o forzada.
- Aspecto de plantilla genérica.

## Enfoques considerados
1. **SvelteKit + shadcn-svelte + Tailwind, `adapter-static`** — elegido. shadcn-svelte está diseñado para SvelteKit; exportación estática compatible con GitHub Pages.
2. Svelte + Vite sin Kit — descartado: más configuración manual sin beneficio.
3. HTML/CSS plano — descartado: el usuario pidió componentes shadcn-svelte.

## Decisiones
- Una sola página con secciones: Inicio, Experiencia (línea de tiempo), Especialidades (tarjetas), Casos de trabajo (3–5 tarjetas con badges), Contacto.
- Botones "Descargar CV" (PDF en `static/`) y "Contacto" en el inicio.
- Modo claro/oscuro (mode-watcher), responsive.
- Bloque "En aprendizaje" (SAP módulos funcionales, ABAP) con badge secundario; ABAP no se presenta como especialidad dominada. "Integración SAP" se mantiene como especialidad (vía APIs C#/.NET). Ajuste del usuario recibido el 2026-12-03.
- Contenido en `src/lib/data/profile.ts`.
- Despliegue con GitHub Actions (`actions/deploy-pages`); sin `base path` porque es el repo `usuario.github.io`.

## Queda a criterio del implementador
- Tipografía, paleta y detalles visuales dentro del estilo shadcn.
- Datos de ejemplo hasta que el usuario entregue los reales.
