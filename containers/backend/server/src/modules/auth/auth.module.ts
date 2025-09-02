import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { ConfigurationModule } from "../configuration/configuration.module";
import { CryptoModule } from "../crypto/crypto.module";
import { AuthService } from "./services/auth/auth.service";
import { JwtConfigService } from "./services/jwt-config/jwt-config.service";

@Module({
	imports: [
		JwtModule.registerAsync({
			imports: [ConfigurationModule],
			useClass: JwtConfigService,
			global: true,
		}),
		CryptoModule,
		ConfigurationModule,
	],
	providers: [AuthService, JwtConfigService],
	exports: [AuthService],
})
export class AuthModule {}
