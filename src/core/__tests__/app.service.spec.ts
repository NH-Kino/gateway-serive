import { Test, TestingModule } from '@nestjs/testing'

import { AppService } from '../app.service'

describe('AppService', () => {
	let service: AppService

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [AppService]
		}).compile()

		service = module.get<AppService>(AppService)
	})

	describe('getHello', () => {
		it('should return welcome message', () => {
			const result = service.getHello()

			expect(result).toEqual({
				message: 'Добро пожаловать в NH-Kino API'
			})
		})

		it('should have correct message structure', () => {
			const result = service.getHello()

			expect(result).toHaveProperty('message')
			expect(typeof result.message).toBe('string')
			expect(result.message).toBe('Добро пожаловать в NH-Kino API')
		})
	})

	describe('health', () => {
		it('should return health status with timestamp', () => {
			const result = service.health()

			expect(result).toHaveProperty('status')
			expect(result).toHaveProperty('timestamp')
			expect(result.status).toBe('ok')
			expect(result.timestamp).toBeDefined()
		})

		it('should have valid ISO timestamp', () => {
			const result = service.health()
			const timestamp = new Date(result.timestamp)

			expect(timestamp instanceof Date).toBe(true)
			expect(isNaN(timestamp.getTime())).toBe(false)
			expect(result.timestamp).toMatch(
				/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
			)
		})

		it('should always return status "ok"', () => {
			const result1 = service.health()
			const result2 = service.health()

			expect(result1.status).toBe('ok')
			expect(result2.status).toBe('ok')
		})
	})

	it('should be defined', () => {
		expect(service).toBeDefined()
	})
})
