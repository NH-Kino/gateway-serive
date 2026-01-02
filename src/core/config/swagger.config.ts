import { INestApplication } from '@nestjs/common'
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger'

import { defaultSwaggerConfig, SwaggerConfig } from '../../shared/constants'

export function setupSwagger(
	app: INestApplication,
	config: Partial<SwaggerConfig> = {}
): OpenAPIObject {
	const swaggerConfig = { ...defaultSwaggerConfig, ...config }

	const documentBuilder = new DocumentBuilder()
		.setTitle(swaggerConfig.title)
		.setDescription(swaggerConfig.description)
		.setVersion(swaggerConfig.version)
		.addBearerAuth()

	const document = SwaggerModule.createDocument(app, documentBuilder.build())

	SwaggerModule.setup(swaggerConfig.path, app, document, {
		yamlDocumentUrl: '/openapi.yaml'
	})

	return document
}
