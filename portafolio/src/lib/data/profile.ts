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
	name: 'David Santos (davElsanto)',
	role: 'Analista de Aplicaciones y Desarrollador Fullstack',
	summary:
		'Soporte y evolución de sistemas empresariales, con foco en integraciones con SAP mediante APIs en C#/.NET, optimización de SQL Server y administración de aplicaciones en IIS.',
	location: 'Guayaquil, Ecuador',
	contact: {
		email: 'dev-des@outlook.com',
		linkedin: 'https://www.linkedin.com/in/david-santos-sulca-3b33341b2',
		github: 'https://github.com/davElsanto'
	},
	experience: [
		{
			title: 'Analista de Aplicaciones',
			company: 'TONICORP',
			period: 'Abr. 2025 - Actualidad',
			highlights: [
				'Soporte y evolución de sistemas empresariales.',
				'Integración de aplicaciones con SAP mediante APIs en C#/.NET.',
				'Administración y soporte de aplicaciones publicadas en IIS.',
				'Análisis y optimización de bases de datos SQL Server.',
				'Mantenimiento de aplicaciones legacy en VB6 y ASP.NET Web Forms.',
				'Desarrollo de nuevas soluciones con Flutter.'
			]
		},
		{
			title: 'Ingeniero de Software',
			company: 'Integrity Solutions · Clientes: Torres y Torres, Banco Bolivariano',
			period: 'May. 2023 - Sept. 2024',
			highlights: [
				'Desarrollo backend en .NET, Laravel y Java.',
				'Desarrollo frontend en .NET, PHP (legacy), JavaScript, Angular e Ionic.',
				'Mantenimiento y creación de procedimientos almacenados en SQL Server.',
				'Manejo de repositorios con Git y coordinación de equipos pequeños.'
			]
		},
		{
			title: 'Ingeniero de Software',
			company: 'Viamatica · Cliente: Banco de Guayaquil',
			period: 'Jul. 2022 - May. 2023',
			highlights: [
				'Desarrollo backend de aplicación web en .NET y JavaScript.',
				'Manejo de repositorios con Git.'
			]
		},
		{
			title: 'Ingeniero de Software',
			company: 'Netby · Cliente: Banco Produbanco',
			period: 'Oct. 2021 - Mar. 2022',
			highlights: [
				'Desarrollo backend de aplicaciones .NET.',
				'Desarrollo de tareas automatizadas (BAT).',
				'Manejo de repositorios con Git.'
			]
		},
		{
			title: 'Desarrollador Full Stack',
			company: 'Plugthem S.A.',
			period: 'Jun. 2021 - Ago. 2021',
			highlights: [
				'Desarrollo de APIs backend en Laravel.',
				'Desarrollo frontend de aplicación web en Angular.',
				'Manejo de repositorios con Git.'
			]
		},
		{
			title: 'Analista de Sistemas',
			company: 'Comercial Kywi S.A.',
			period: 'Oct. 2018 - Sept. 2020',
			highlights: []
		},
		{
			title: 'Desarrollador Full Stack',
			company: 'Relative Engine',
			period: 'Ago. 2017 - Ago. 2018',
			highlights: [
				'Desarrollo backend en Java, ASP.NET y .NET Core con C#.',
				'Desarrollo frontend en Angular, Bootstrap, Kendo UI, jQuery y JavaScript.',
				'Mantenimiento de bases de datos SQL Server.',
				'CI/CD con Jenkins y seguimiento de incidencias con Mantis y Bugzilla.'
			]
		},
		{
			title: 'Desarrollador Web',
			company: 'Freelance',
			period: 'Mar. 2017 - Jun. 2017',
			highlights: [
				'Desarrollo web para el Ministerio del Ambiente con WordPress.',
				'Mantenimiento de bases de datos MySQL.'
			]
		},
		{
			title: 'Desarrollador Frontend',
			company: 'Tipti',
			period: 'Jul. 2016 - Feb. 2017',
			highlights: [
				'Desarrollo frontend con Ionic Framework.',
				'Manejo de repositorios con GitLab.'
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
	cases: [],
	learning: [
		{ name: 'SAP (módulos funcionales)' },
		{
			name: 'ABAP',
			note: 'Profundizando en desarrollo ABAP para ampliar las integraciones que hoy hago desde C#/.NET.'
		}
	]
};
