import { Inject, Injectable, OnModuleInit } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { AuthServiceClient, SendOtpRequest } from '@nh-kino/contracts/gen/auth'
import { MICROSERVICES } from 'src/shared/constants'

@Injectable()
export class AuthClientGrpc implements OnModuleInit {
	private authService: AuthServiceClient

	public constructor(
		@Inject(MICROSERVICES.auth.name) private readonly client: ClientGrpc
	) {}

	public onModuleInit() {
		this.authService = this.client.getService<AuthServiceClient>(
			MICROSERVICES.auth.service
		)
	}

	public sendOtp(request: SendOtpRequest) {
		return this.authService.sendOtp(request)
	}
}
