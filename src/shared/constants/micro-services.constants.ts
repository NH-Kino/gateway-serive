export const MICROSERVICES: MicroServiceConstantsType = {
	auth: {
		name: 'AUTH_PACKAGE',
		package: 'auth.v1',
		protoUrl: 'node_modules/@nh-kino/contracts/proto/auth.proto',
		service: 'AuthService'
	}
}

type MicroServiceConfig = {
	name: string
	package: string
	protoUrl: string
	service: string
}

type MicroServiceConstantsType = {
	[key: string]: MicroServiceConfig
}
