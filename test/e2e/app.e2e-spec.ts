import { INestApplication } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import { AppModule } from 'src/core/app.module'
import * as request from 'supertest'

describe('AppController (e2e)', () => {
	let app: INestApplication

	beforeAll(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			imports: [AppModule]
		}).compile()

		app = moduleFixture.createNestApplication()
		await app.init()
	})

	describe('GET /', () => {
		it('should return welcome message', () => {
			return request(app.getHttpServer())
				.get('/')
				.expect(200)
				.expect(res => {
					expect(res.body).toEqual({
						message: 'Добро пожаловать в NH-Kino API'
					})
				})
		})

		it('should have correct content-type', () => {
			return request(app.getHttpServer())
				.get('/')
				.expect('Content-Type', /json/)
		})
	})

	describe('GET /health', () => {
		it('should return health status', () => {
			return request(app.getHttpServer())
				.get('/health')
				.expect(200)
				.expect(res => {
					expect(res.body).toHaveProperty('status')
					expect(res.body).toHaveProperty('timestamp')
					expect(res.body.status).toBe('ok')

					// Проверяем что timestamp валидная дата
					const timestamp = new Date(res.body.timestamp)
					expect(timestamp instanceof Date).toBe(true)
					expect(isNaN(timestamp.getTime())).toBe(false)
				})
		})

		it('should have valid ISO timestamp', () => {
			return request(app.getHttpServer())
				.get('/health')
				.expect(200)
				.expect(res => {
					expect(res.body.timestamp).toMatch(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
					)
				})
		})
	})

	describe('Non-existent endpoints', () => {
		it('should return 404 for unknown routes', () => {
			return request(app.getHttpServer()).get('/nonexistent').expect(404)
		})

		it('should return 404 for POST to /', () => {
			return request(app.getHttpServer()).post('/').expect(404)
		})
	})

	afterAll(async () => {
		await app.close()
	})
})
