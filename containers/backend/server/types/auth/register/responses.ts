import z from "zod";

export const RegisterUserReqSchema = z.object({
  email: z.email(),

  /*
   * PASSWORD COMPLEXITY RULES
   *
   * Must be between 8 and 50 chars long
   * Must contain at least one lowercase
   * Must contain at least one uppercase
   * Must contain at least one special symbol
   * Must contain at least one number
   */
  password: z
    .string()
    .min(8)
    .max(50)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/),

  fullName: z.string().min(1),
});

export type RegisterUserReq = z.infer<typeof RegisterUserReqSchema>;
