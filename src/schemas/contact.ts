import { z } from "zod";

/** Keep feedback options centralized so UI, API, and tests share one source. */
export const Feedback = z.enum(["one", "two", "three", "four", "five"]);
export type Feedback = z.infer<typeof Feedback>;

/** Reusable trimmed non-empty string with i18n-ready error keys. */
const nonEmptyTrimmed = z
  .string()
  .transform((s) => s.trim())
  .pipe(z.string().min(1, { message: "errors.required" }));

export const ContactSchema = z.object({
  name: nonEmptyTrimmed,
  email: z
    .string()
    .trim()
    .min(1, { message: "errors.email.required" })
    .email({ message: "errors.email.invalid" })
    .transform((v) => v.toLowerCase()),
  message: nonEmptyTrimmed,
  feedback: Feedback.default("one"),
});

/** What your form handles (RHF values). */
export type ContactInput = z.infer<typeof ContactSchema>;

/** What you POST (identical here, but exported for clarity/decoupling). */
export type ContactDTO = ContactInput;

/** Optional helper to validate + get clean DTO in one call. */
export function toContactDTO(raw: unknown): { data?: ContactDTO; errors?: z.ZodFlattenedError<ContactInput> } {
  const result = ContactSchema.safeParse(raw);
  if (!result.success) {
    return { errors: result.error.flatten() };
  }
  return { data: result.data };
}
