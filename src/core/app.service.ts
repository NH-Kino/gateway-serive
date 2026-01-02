import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
	public getHello() {
		return { message: 'Добро пожаловать в NH-Kino API' }
	}

	public health() {
		return {
			status: 'ok',
			timestamp: new Date().toISOString()
		}
	}
}
