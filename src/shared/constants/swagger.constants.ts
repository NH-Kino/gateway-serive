export interface SwaggerConfig {
	title: string
	description: string
	version: string
	path: string
}

export const defaultSwaggerConfig: SwaggerConfig = {
	title: 'NH-Kino API',
	description: 'Это основной микросервис во всей структуре NH-Kino',
	version: '1.0.0',
	path: '/docs'
}
