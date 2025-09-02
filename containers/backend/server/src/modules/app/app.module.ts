import { Module } from "@nestjs/common";
import { APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { ZodSerializerInterceptor, ZodValidationPipe } from "nestjs-zod";
import { AuthModule } from "../auth/auth.module";
import { AuthController } from "../auth/controllers/auth/auth.controller";
import { ConfigurationModule } from "../configuration/configuration.module";
import { AppController } from "./controllers/app.controller";

@Module({
	imports: [AuthModule, ConfigurationModule],
	controllers: [AppController, AuthController],
	providers: [
		{
			provide: APP_PIPE,
			useClass: ZodValidationPipe,
		},
		{
			provide: APP_INTERCEPTOR,
			useClass: ZodSerializerInterceptor,
		},
	],
})
export class AppModule {}
