import type { Request } from "express";
import { createZodDto } from "nestjs-zod";
import { z } from "zod";

//////////////////////////////////////////////////////////
const CustomErrorSchema = z.object({
	code: z
		.string()
		.min(
			1,
			"All application errors should have an associated code to reference",
		),
	details: z.string().optional(),
});
//////////////////////////////////////////////////////////
const BasicResponseSchema = z.object({
	statusCode: z.number().int().min(100).max(599),
	message: z.string().optional(),
	errors: z.array(CustomErrorSchema).optional(),
});
//////////////////////////////////////////////////////////
class BasicResponseDTO extends createZodDto(BasicResponseSchema) {}
type BasicResponseType = z.infer<typeof BasicResponseSchema>;
//////////////////////////////////////////////////////////
interface RequestWithUser extends Request {
	user?: string;
}
//////////////////////////////////////////////////////////
const JWTPayloadSchema = z.object({
	sub: z.string().min(1),
	iss: z.string().min(1),
});
type JWTPayloadType = z.infer<typeof JWTPayloadSchema>;
//////////////////////////////////////////////////////////

export {
	BasicResponseSchema,
	BasicResponseDTO,
	type BasicResponseType,
	type RequestWithUser,
	type JWTPayloadType,
};
