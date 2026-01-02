import { ConfigModule } from '@nestjs/config'
import { Test, TestingModule } from '@nestjs/testing'

import { AppController } from '../app.controller'
import { AppModule } from '../app.module'
import { AppService } from '../app.service'

describe('AppModule', () => {
	let module: TestingModule

	beforeAll(async () => {
		module = await Test.createTestingModule({
			imports: [AppModule]
		}).compile()
	})

	it('should be defined', () => {
		expect(module).toBeDefined()
	})

	it('should have AppController', () => {
		const controller = module.get<AppController>(AppController)
		expect(controller).toBeDefined()
		expect(controller).toBeInstanceOf(AppController)
	})

	it('should have AppService', () => {
		const service = module.get<AppService>(AppService)
		expect(service).toBeDefined()
		expect(service).toBeInstanceOf(AppService)
	})

	it('should have ConfigModule configured globally', async () => {
		const configModule = module.get(ConfigModule)
		expect(configModule).toBeDefined()
	})

	it('should resolve AppService dependency in AppController', () => {
		const controller = module.get<AppController>(AppController)
		const service = module.get<AppService>(AppService)

		// Проверяем что сервис инжектирован в контроллер
		expect(controller).toHaveProperty('appService')
		expect((controller as any).appService).toBe(service)
	})

	afterAll(async () => {
		await module.close()
	})
})
