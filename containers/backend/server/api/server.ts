import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import fastify from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { drizzlePlugin } from "./plugins/fastify.drizzle";
import { routes } from "./routes";

export async function buildServer() {
  const server = fastify({
    logger: true,
  }).withTypeProvider<ZodTypeProvider>();

  // 👇 Tell Fastify to use Zod for validation + serialization
  server.setValidatorCompiler(validatorCompiler);
  server.setSerializerCompiler(serializerCompiler);

  await server.register(swagger, {
    openapi: {
      info: {
        title: "Videostore Backend API",
        description: "API documentation using Swagger",
        version: "1.0.0",
      },
      servers: [
        {
          url: `https://api.videostore.localhost`,
        },
      ],
    },
    transform: jsonSchemaTransform,
  });

  await server.register(swaggerUi, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion: "full",
      deepLinking: false,
    },
  });

  // Register our (custom!) Drizzle plugin
  await server.register(drizzlePlugin);

  // Check if Fastify has been properly set
  if (server.database) {
    console.info("Drizzle ORM has been added correctly as a plugin");
  }

  // Register routes
  await server.register(routes);

  return server;
}

export type FastifyServer = Awaited<ReturnType<typeof buildServer>>;
