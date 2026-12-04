# Portafolio GitHub Pages — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio estático de una página (perfil profesional) con SvelteKit + shadcn-svelte, publicable en `usuario.github.io`.

**Architecture:** SvelteKit con `adapter-static` y prerender total. Todo el contenido vive en `src/lib/data/profile.ts` (tipado); cada sección es un componente en `src/lib/components/sections/` que recibe su parte de los datos por props. Despliegue con GitHub Actions a Pages.

**Tech Stack:** SvelteKit 2, Svelte 5 (runes), TypeScript, Tailwind CSS v4, shadcn-svelte (CLI `shadcn-svelte@latest`), mode-watcher, @lucide/svelte, Vitest.

**Spec:** `docs/2026-12-03-portafolio-design.md`

## Global Constraints

- Proyecto en `portafolio/` dentro de la carpeta de la sesión.
- Idioma del contenido: español.
- Sin `paths.base` (repo `usuario.github.io` se sirve en la raíz).
- Componentes UI solo de shadcn-svelte: `button`, `card`, `badge`, `separator`.
- Sin backend, sin formularios, sin blog.
- Datos de ejemplo claramente marcados como tales (nombre "Tu Nombre", usuario `tuusuario`).

## Review Focus

- Recarga en una URL con ancla (`/#casos`) → la página carga y hace scroll a la sección (no 404).
- Modo oscuro sin parpadeo al cargar → mode-watcher `ModeWatcher` en el layout.
- Ancho móvil 375px → sin scroll horizontal; tarjetas en una columna.
- Lista vacía de `cases` → la sección Casos no se renderiza (no queda un título huérfano). Test en Task 2.
- `cvUrl` ausente → el botón "Descargar CV" no aparece. Test en Task 2.

---

### Task 1: Scaffold SvelteKit + shadcn-svelte + build estático

**Files:**
- Create: `portafolio/` (vía `npx sv create`), `portafolio/svelte.config.js`, `portafolio/src/routes/+layout.ts`, `portafolio/src/routes/+layout.svelte`, `portafolio/static/.nojekyll`

- [ ] **Step 1:** `npx sv create portafolio --template minimal --types ts --add tailwindcss vitest --install npm` (sin interacción).
- [ ] **Step 2:** `npm i -D @sveltejs/adapter-static` y en `svelte.config.js` usar `adapter({ fallback: '404.html' })`.
- [ ] **Step 3:** `src/routes/+layout.ts`: `export const prerender = true;`
- [ ] **Step 4:** `npx shadcn-svelte@latest init` (base color slate) y `npx shadcn-svelte@latest add button card badge separator`.
- [ ] **Step 5:** `npm i mode-watcher @lucide/svelte`; `<ModeWatcher />` en `+layout.svelte`.
- [ ] **Step 6:** Verificar: `npm run build` → termina sin errores y existe `build/index.html`.
- [ ] **Step 7:** `git init && git add -A && git commit -m "chore: scaffold SvelteKit + shadcn-svelte"`

### Task 2: Modelo de datos y lógica de visibilidad

**Files:**
- Create: `portafolio/src/lib/data/profile.ts`, `portafolio/src/lib/data/visibility.ts`
- Test: `portafolio/src/lib/data/visibility.test.ts`

**Interfaces:**
- Produces:
  - `type Profile = { name: string; role: string; summary: string; location?: string; cvUrl?: string; contact: { email: string; linkedin?: string; github?: string }; experience: Experience[]; skills: Skill[]; cases: Case[]; learning?: Learning[] }`
  - `type Learning = { name: string; note?: string }`
  - `type Experience = { title: string; company: string; period: string; highlights: string[] }`
  - `type Skill = { name: string; description: string; icon: string; tags: string[] }` (`icon` = nombre de ícono lucide)
  - `type Case = { title: string; problem: string; solution: string; result: string; tech: string[] }`
  - `export const profile: Profile`
  - `hasCases(p: Profile): boolean`, `hasCv(p: Profile): boolean`, `hasLearning(p: Profile): boolean` en `visibility.ts`

- [ ] **Step 1:** Tests: `hasCases({...profile, cases: []}) === false`; `hasCases(profile) === true`; `hasCv({...profile, cvUrl: undefined}) === false`; `hasCv({...profile, cvUrl: '  '}) === false`; `hasCv(profile) === true`; `hasLearning({...profile, learning: undefined}) === false`; `hasLearning({...profile, learning: []}) === false`; `hasLearning(profile) === true`.
- [ ] **Step 2:** `npx vitest run src/lib/data` → FAIL (módulo inexistente).
- [ ] **Step 3:** Implementar tipos y `profile` con datos de ejemplo: 2 cargos, 6 especialidades (Integración SAP, APIs C#/.NET, SQL Server, IIS, Legacy VB6/Web Forms, Flutter), 4 casos, `cvUrl: '/cv.pdf'`, `learning: [{ name: 'SAP (módulos funcionales)' }, { name: 'ABAP', note: 'Profundizando en desarrollo ABAP para ampliar las integraciones que hoy hago desde C#/.NET.' }]`. La especialidad "Integración SAP" describe integración vía APIs C#/.NET; ABAP NO aparece en `skills` ni en sus tags. Implementar `visibility.ts`.
- [ ] **Step 4:** `npx vitest run src/lib/data` → PASS.
- [ ] **Step 5:** Commit `feat: modelo de datos del perfil`.

### Task 3: Secciones y página

**Files:**
- Create: `portafolio/src/lib/components/sections/{Header,Hero,Experience,Skills,Cases,Contact,Footer}.svelte`, `portafolio/src/lib/components/ModeToggle.svelte`, `portafolio/static/cv.pdf` (placeholder)
- Modify: `portafolio/src/routes/+page.svelte`, `portafolio/src/app.html` (`lang="es"`)

**Interfaces:**
- Consumes: `profile`, `hasCases`, `hasCv`, `hasLearning` (Task 2).
- Cada sección recibe props tipadas (`{ profile }` o su subconjunto) y tiene `id` de ancla: `inicio`, `experiencia`, `especialidades`, `casos`, `contacto`.

- [ ] **Step 1:** Header fijo con navegación por anclas y `ModeToggle` (patrón de la doc de shadcn-svelte con mode-watcher).
- [ ] **Step 2:** Hero: nombre, rol, resumen; `Button` "Descargar CV" solo si `hasCv`, `Button variant="outline"` "Contacto" → `#contacto`.
- [ ] **Step 3:** Experience: línea de tiempo vertical; Skills: grid `Card` 1/2/3 columnas con ícono y `Badge`s; Cases (solo si `hasCases`): `Card` con Problema / Solución / Resultado y `Badge`s de tecnología; Contact: tarjeta con enlaces mailto/LinkedIn/GitHub.
- [ ] **Step 3b:** Bloque "En aprendizaje" dentro de la sección Especialidades, debajo del grid (solo si `hasLearning`): cada ítem con su nombre, `note` si existe y `Badge variant="secondary"` con texto "En aprendizaje". Visualmente subordinado a las especialidades.
- [ ] **Step 4:** `+page.svelte` compone las secciones; `<svelte:head>` con `<title>` y `meta description`.
- [ ] **Step 5:** Verificar: `npm run check` sin errores y `npm run build` OK.
- [ ] **Step 6:** Revisión visual en `npm run preview` a 1280px y 375px, modo claro y oscuro (ver Review Focus).
- [ ] **Step 7:** Commit `feat: secciones del portafolio`.

### Task 4: Despliegue a GitHub Pages

**Files:**
- Create: `portafolio/.github/workflows/deploy.yml`, `portafolio/README.md`

- [ ] **Step 1:** Workflow en push a `main`: checkout, setup-node 22 con cache npm, `npm ci`, `npm run build`, `actions/upload-pages-artifact` (path `build`), job `deploy` con `actions/deploy-pages`; permisos `pages: write`, `id-token: write`.
- [ ] **Step 2:** README: cómo editar `profile.ts`, reemplazar `static/cv.pdf`, crear repo `usuario.github.io`, y activar Settings → Pages → Source: GitHub Actions.
- [ ] **Step 3:** Commit `ci: despliegue a GitHub Pages`.
