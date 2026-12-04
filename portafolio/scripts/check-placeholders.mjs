import { readFileSync } from 'node:fs';

const file = new URL('../src/lib/data/profile.ts', import.meta.url);
const content = readFileSync(file, 'utf8');
const placeholders = ['Tu Nombre', 'tuusuario', 'tu@correo.com', 'Ciudad, País', 'Empresa Ejemplo', 'Compañía Muestra', 'Integración de pedidos con SAP', 'Optimización de consultas lentas', 'Migración de aplicación a IIS', 'Modernización de módulo VB6'];
const found = placeholders.filter((p) => content.includes(p));

if (found.length > 0) {
	console.error(
		`Error: src/lib/data/profile.ts todavía contiene datos de ejemplo: ${found.join(', ')}.\n` +
			'Reemplázalos por tu información real antes de publicar.'
	);
	process.exit(1);
}

console.log('OK: no se encontraron datos de ejemplo en profile.ts.');
