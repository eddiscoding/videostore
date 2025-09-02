import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { cleanupOpenApiDoc } from "nestjs-zod";
import { AppModule } from "./modules/app/app.module";
import { ConfigurationService } from "./modules/configuration/services/configuration/configuration.service";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	// Initialize Swagger Module & Configure OpenAPI Doc
	const swaggerConfig = new DocumentBuilder()
		.setTitle("Videostore - Backend")
		.setDescription("API for the Videostore applications")
		.setVersion("1.0.0")
		.addBearerAuth()
		.build();

	// Build Swagger UI
	const documentFactory = () =>
		SwaggerModule.createDocument(app, swaggerConfig);
	SwaggerModule.setup("docs", app, cleanupOpenApiDoc(documentFactory()));

	// TODO: Find a better way to do this?
	const configService = new ConfigurationService();
	const envConfig = configService.getEnvConfiguration();

	await app.listen(Number(envConfig.PORT), envConfig.HOST);
}

bootstrap();
