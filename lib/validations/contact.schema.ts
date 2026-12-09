import * as z from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "nameMin" })
    .max(50, { message: "nameMax" }),

  email: z
    .string()
    .trim()
    .min(1, { message: "emailRequired" })
    .email({ message: "emailInvalid" }),

  message: z
    .string()
    .trim()
    .min(10, { message: "messageMin" })
    .max(1000, { message: "messageMax" }),
});

export type ContactSchemaInput = z.infer<typeof contactSchema>;
