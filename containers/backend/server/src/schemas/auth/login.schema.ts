import { createZodDto } from "nestjs-zod";
import { z } from "zod";
import { BasicResponseSchema } from "../common/common.schema";

//////////////////////////////////////////////////////////
const LoginRequestSchema = z.object({
	email: z.email(),
	password: z.string().min(1),
});
//////////////////////////////////////////////////////////
class LoginRequestDTO extends createZodDto(LoginRequestSchema) {}
//////////////////////////////////////////////////////////
const LoginResponseSchema = BasicResponseSchema.extend({
	data: z
		.object({
			token: z.jwt(),
		})
		.optional(),
});
//////////////////////////////////////////////////////////
class LoginResponseDTO extends createZodDto(LoginResponseSchema) {}
type LoginResponseType = z.infer<typeof LoginResponseSchema>;
//////////////////////////////////////////////////////////
export {
	LoginRequestSchema,
	LoginRequestDTO,
	LoginResponseSchema,
	LoginResponseDTO,
	type LoginResponseType,
};
