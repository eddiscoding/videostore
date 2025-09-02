import { Injectable } from "@nestjs/common";
import type { JwtOptionsFactory } from "@nestjs/jwt";
import { ConfigurationService } from "@/modules/configuration/services/configuration/configuration.service";

@Injectable()
export class JwtConfigService implements JwtOptionsFactory {
	constructor(private readonly configService: ConfigurationService) {}

	createJwtOptions() {
		return {
			secret: this.configService.getEnvConfiguration().JWT_SECRET,
			signOptions: {
				issuer: this.configService.getEnvConfiguration().JWT_ISSUED_BY,
				expiresIn: this.configService.getEnvConfiguration().JWT_EXPIRES_IN,
			},
		};
	}
}
