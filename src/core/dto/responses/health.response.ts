import { ApiProperty } from '@nestjs/swagger'

export class HealthResponses {
	@ApiProperty({
		example: 'ok'
	})
	public status: string

	@ApiProperty({
		example: '2026-01-02T14:00:00.000Z'
	})
	public timestamp: string
}
