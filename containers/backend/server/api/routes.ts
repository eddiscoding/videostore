import argon2 from "argon2";
import type { FastifyPluginAsync } from "fastify";
import { usersTable } from "@/database/users";
import {
  type RegisterUserReq,
  RegisterUserReqSchema,
} from "@/types/auth/register/responses";
import type { BasicResponse, ResponseWithData } from "@/types/basic-responses";
import { BasicResponseSchema } from "@/types/basic-responses";

const routes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    "/",
    {
      schema: {
        description: "Healtchcheck Endpoint",
        response: {
          200: BasicResponseSchema,
          400: BasicResponseSchema,
          500: BasicResponseSchema,
        },
      },
    },
    async (_request, reply) => {
      try {
        reply.status(200).send({
          statusCode: 200,
          error: false,
          message: ".",
        });
      } catch (_error) {
        reply.status(500).send({
          statusCode: 500,
          error: true,
          message: "An unexpected error occurred",
        });
      }
    },
  );

  fastify.post<{
    Body: RegisterUserReq;
    Reply: ResponseWithData | BasicResponse;
  }>(
    "/api/v1/auth/register",
    {
      schema: {
        description: "Sign up a new user in the system",
        body: RegisterUserReqSchema,
        response: {
          200: BasicResponseSchema,
          400: BasicResponseSchema,
          500: BasicResponseSchema,
        }
      },
    },
    async (request, reply) => {
      const { database } = fastify;

      const { email, password, fullName } = request.body;
      const hashedPassword = await argon2.hash(password);

      try {
        await database.insert(usersTable).values({
          email,
          password: hashedPassword,
          fullName,
          isActive: true,
        });
      } catch (error) {
        reply.status(500).send({
          statusCode: 500,
          error: true,
          message: error instanceof Error ? error.message : "Unknown Error",
        });

        return;
      }

      reply.status(200).send({
        statusCode: 200,
        error: false,
        message: "User created succesfully",
      });
    },
  );
};

export { routes };
