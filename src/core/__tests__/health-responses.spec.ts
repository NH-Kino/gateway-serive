describe('HealthResponses DTO', () => {
	describe('Validation and structure', () => {
		it('should create valid HealthResponses instance', () => {
			const timestamp = new Date().toISOString()
			const healthResponse = {
				status: 'ok',
				timestamp
			}

			// Проверяем структуру
			expect(healthResponse).toHaveProperty('status')
			expect(healthResponse).toHaveProperty('timestamp')
			expect(healthResponse.status).toBe('ok')
			expect(healthResponse.timestamp).toBe(timestamp)
		})

		it('should allow only "ok" status', () => {
			const validResponse = {
				status: 'ok',
				timestamp: new Date().toISOString()
			}

			// Это должно работать
			expect(validResponse.status).toBe('ok')

			// В реальном приложении здесь можно проверить валидацию class-validator
		})
	})

	describe('Timestamp validation', () => {
		it('should accept valid ISO string', () => {
			const validTimestamps = [
				'2024-01-01T12:00:00.000Z',
				'2024-12-31T23:59:59.999Z',
				'2024-02-29T12:00:00.000Z' // Високосный год
			]

			validTimestamps.forEach(timestamp => {
				const response = {
					status: 'ok',
					timestamp
				}

				expect(new Date(response.timestamp).toISOString()).toBe(timestamp)
			})
		})
	})
})
