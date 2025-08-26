import z from "zod";

export const BasicResponseSchema = z.object({
  statusCode: z.number().int().min(100).max(599),
  error: z.boolean().default(false),
  message: z.string(),
});

export const ResponseWithDataSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  BasicResponseSchema.extend({
    data: dataSchema,
  });

export type BasicResponse = z.infer<typeof BasicResponseSchema>;
export type ResponseWithData = z.infer<typeof ResponseWithDataSchema>;
