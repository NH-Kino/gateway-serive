import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { MICROSERVICES } from 'src/shared/constants'

import { AuthController } from './auth.controller'
import { AuthClientGrpc } from './auth.grpc'

@Module({
	imports: [
		ClientsModule.registerAsync([
			{
				name: MICROSERVICES.auth.name,
				useFactory: (configService: ConfigService) => ({
					transport: Transport.GRPC,
					options: {
						package: MICROSERVICES.auth.package,
						protoPath: MICROSERVICES.auth.protoUrl,
						url: configService.getOrThrow<string>('AUTH_GRPC_URL')
					}
				}),
				inject: [ConfigService]
			}
		])
	],
	controllers: [AuthController],
	providers: [AuthClientGrpc]
})
export class AuthModule {}
