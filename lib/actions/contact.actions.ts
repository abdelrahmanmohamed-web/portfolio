// Define Zod validation schema for form inputs
// Extract input data from FormData
// Validate input data against Zod schema
// Call email.service.sendContactEmail() with validated data
// Handle success/failure responses
// Return result object to be used by React useActionState hook
"use server";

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

  const validatedFields = contactSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!validatedFields.success) {
    return {
      success: false,
      message: "Please fix the errors.",
      errors: validatedFields.error.flatten().fieldErrors,
      values,
    };
  }

  const result = await sendContactEmail(validatedFields.data);

  if (!result.success) {
    return {
      success: false,
      message: "Failed to send email due to a server error. Try again later.",
    };
  }

  return {
    success: true,
    message: "Thank you! Your message has been sent successfully.",
  };
}
