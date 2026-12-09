// Define Zod validation schema for form inputs
// Extract input data from FormData
// Validate input data against Zod schema
// Call email.service.sendContactEmail() with validated data
// Handle success/failure responses
// Return result object to be used by React useActionState hook
"use server";

import * as z from "zod";
import sendContactEmail from "@/lib/services/email.service";
import { contactSchema } from "@/lib/validations/contact.schema";
import type { ActionResponse } from "@/types/contact";

export default async function submitContact(
  _prevState: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const validatedFields = contactSchema.safeParse(values);
  if (!validatedFields.success) {
    return {
      success: false,
      message: "validationError",
      errors: z.flattenError(validatedFields.error).fieldErrors,
      values,
    };
  }

  const result = await sendContactEmail(validatedFields.data);

  if (!result.success) {
    return {
      success: false,
      message: "serverError",
      values,
    };
  }

  return {
    success: true,
    message: "success",
  };
}
