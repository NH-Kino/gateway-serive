import { Test, TestingModule } from '@nestjs/testing'

import { AppController } from '../app.controller'
import { AppService } from '../app.service'

describe('AppController', () => {
	let controller: AppController
	let service: AppService

	const mockAppService = {
		getHello: jest.fn(),
		health: jest.fn()
	}

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [AppController],
			providers: [
				{
					provide: AppService,
					useValue: mockAppService
				}
			]
		}).compile()

		controller = module.get<AppController>(AppController)
		service = module.get<AppService>(AppService)
	})

	afterEach(() => {
		jest.clearAllMocks()
	})

	describe('getHello', () => {
		it('should call appService.getHello and return result', () => {
			const mockResult = { message: 'Добро пожаловать в NH-Kino API' }
			mockAppService.getHello.mockReturnValue(mockResult)

			const result = controller.getHello()

			expect(service.getHello).toHaveBeenCalledTimes(1)
			expect(result).toEqual(mockResult)
			expect(result).toEqual({
				message: 'Добро пожаловать в NH-Kino API'
			})
		})

		it('should handle different return values from service', () => {
			const mockResult = { message: 'Test message' }
			mockAppService.getHello.mockReturnValue(mockResult)

			const result = controller.getHello()

			expect(result).toBe(mockResult)
		})
	})

	describe('health', () => {
		it('should call appService.health and return result', () => {
			const mockTimestamp = '2024-01-01T12:00:00.000Z'
			const mockResult = {
				status: 'ok',
				timestamp: mockTimestamp
			}
			mockAppService.health.mockReturnValue(mockResult)

			const result = controller.health()

			expect(service.health).toHaveBeenCalledTimes(1)
			expect(result).toEqual(mockResult)
			expect(result).toEqual({
				status: 'ok',
				timestamp: mockTimestamp
			})
		})

		it('should return health check with current timestamp', () => {
			const mockTimestamp = new Date().toISOString()
			mockAppService.health.mockReturnValue({
				status: 'ok',
				timestamp: mockTimestamp
			})

			const result = controller.health()

			expect(result.timestamp).toBe(mockTimestamp)
		})
	})

	it('should be defined', () => {
		expect(controller).toBeDefined()
	})

	it('should have AppService injected', () => {
		expect(service).toBeDefined()
		expect(service).toBe(mockAppService)
	})
})
