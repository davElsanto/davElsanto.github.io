export type Learning = { name: string; note?: string };
export type Experience = { title: string; company: string; period: string; highlights: string[] };
/** `icon` es el nombre de un ícono de lucide. */
export type Skill = { name: string; description: string; icon: string; tags: string[] };
export type Case = {
	title: string;
	problem: string;
	solution: string;
	result: string;
	tech: string[];
};
export type Profile = {
	name: string;
	role: string;
	summary: string;
	location?: string;
	cvUrl?: string;
	contact: { email: string; linkedin?: string; github?: string };
	experience: Experience[];
	skills: Skill[];
	cases: Case[];
	learning?: Learning[];
};

export const profile: Profile = {
	name: 'Tu Nombre',
	role: 'Analista de Aplicaciones y Desarrollador Fullstack',
	summary:
		'Soporte y evolución de sistemas empresariales, con foco en integraciones con SAP mediante APIs en C#/.NET, optimización de SQL Server y administración de aplicaciones en IIS.',
	location: 'Ciudad, País',
	cvUrl: '/cv.pdf',
	contact: {
		email: 'tu@correo.com',
		linkedin: 'https://www.linkedin.com/in/tuusuario',
		github: 'https://github.com/tuusuario'
	},
	experience: [
		{
			title: 'Analista de Aplicaciones',
			company: 'Empresa Ejemplo S.A.',
			period: '2020 - Actualidad',
			highlights: [
				'Soporte y evolución de sistemas empresariales críticos.',
				'Desarrollo de APIs en C# para la integración con SAP.',
				'Administración de aplicaciones publicadas en IIS.',
				'Análisis y optimización de consultas en SQL Server.'
			]
		},
		{
			title: 'Desarrollador Fullstack',
			company: 'Compañía Muestra Ltda.',
			period: '2016 - 2020',
			highlights: [
				'Mantenimiento de aplicaciones legacy en VB6 y ASP.NET Web Forms.',
				'Desarrollo de módulos nuevos en C# y SQL Server.',
				'Documentación y traspaso de conocimiento al equipo de soporte.'
			]
		}
	],
	skills: [
		{
			name: 'Integración SAP',
			description:
				'Integración de aplicaciones con SAP mediante APIs desarrolladas en C#/.NET, con manejo de errores y trazabilidad.',
			icon: 'plug',
			tags: ['SAP', 'APIs', 'C#', '.NET']
		},
		{
			name: 'APIs C#/.NET',
			description: 'Diseño y desarrollo de APIs REST para uso corporativo, seguras y documentadas.',
			icon: 'server',
			tags: ['C#', '.NET', 'REST', 'Web API']
		},
		{
			name: 'SQL Server',
			description:
				'Análisis de planes de ejecución, índices y consultas para mejorar el rendimiento de bases de datos.',
			icon: 'database',
			tags: ['T-SQL', 'Índices', 'Rendimiento']
		},
		{
			name: 'IIS',
			description:
				'Publicación, configuración y soporte de aplicaciones web en IIS, incluyendo pools, bindings y certificados.',
			icon: 'globe',
			tags: ['IIS', 'Windows Server', 'Despliegue']
		},
		{
			name: 'Legacy VB6 / Web Forms',
			description:
				'Mantenimiento y evolución de aplicaciones heredadas en Visual Basic 6.0 y ASP.NET Web Forms.',
			icon: 'history',
			tags: ['VB6', 'Web Forms', 'Visual Studio 2010']
		},
		{
			name: 'Flutter',
			description: 'Desarrollo de nuevas aplicaciones móviles y multiplataforma con Flutter.',
			icon: 'smartphone',
			tags: ['Flutter', 'Dart', 'Móvil']
		}
	],
	cases: [
		{
			title: 'Integración de pedidos con SAP',
			problem: 'Los pedidos se cargaban manualmente en SAP, con retrasos y errores de digitación.',
			solution:
				'Se desarrolló una API en C#/.NET que valida los pedidos y los envía a SAP, con registro de cada intento.',
			result: 'Se eliminó la carga manual y se redujeron los errores de digitación.',
			tech: ['C#', '.NET', 'SAP', 'SQL Server']
		},
		{
			title: 'Optimización de consultas lentas',
			problem: 'Un reporte operativo tardaba varios minutos y bloqueaba a otros usuarios.',
			solution:
				'Se analizaron los planes de ejecución, se crearon índices y se reescribieron consultas críticas.',
			result: 'El reporte pasó de minutos a pocos segundos.',
			tech: ['SQL Server', 'T-SQL']
		},
		{
			title: 'Migración de aplicación a IIS',
			problem: 'Una aplicación web dependía de un servidor antiguo sin soporte.',
			solution:
				'Se migró a un servidor nuevo con IIS, se ajustaron pools y certificados y se documentó el despliegue.',
			result: 'Se retiró el servidor antiguo y el despliegue quedó documentado y repetible.',
			tech: ['IIS', 'ASP.NET Web Forms', 'Windows Server']
		},
		{
			title: 'Modernización de módulo VB6',
			problem: 'Un módulo en VB6 era difícil de mantener y no se integraba con otros sistemas.',
			solution:
				'Se expuso su lógica mediante una API en C# y se mantuvo la interfaz existente mientras se migraba por etapas.',
			result: 'Menor riesgo operativo y una ruta clara de migración.',
			tech: ['VB6', 'C#', '.NET', 'SQL Server']
		}
	],
	learning: [
		{ name: 'SAP (módulos funcionales)' },
		{
			name: 'ABAP',
			note: 'Profundizando en desarrollo ABAP para ampliar las integraciones que hoy hago desde C#/.NET.'
		}
	]
};
