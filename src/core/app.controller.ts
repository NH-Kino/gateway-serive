import { Controller, Get } from '@nestjs/common'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'

import { AppService } from './app.service'
import { HealthResponses } from './dto'

@Controller()
export class AppController {
	public constructor(private readonly appService: AppService) {}

	@ApiOperation({
		summary: 'Добро пожаловать',
		description: 'Возвращает сообщение с приветствием от системы'
	})
	@Get()
	public getHello() {
		return this.appService.getHello()
	}

	@ApiOperation({
		summary: 'Состояние системы',
		description: 'Проверяет запущен работает ли необходимый сервис'
	})
	@ApiOkResponse({
		type: HealthResponses
	})
	@Get('health')
	public health() {
		return this.appService.health()
	}
}
