import z from "zod";

export const Feedback = z.enum(["one", "two", "three", "four", "five"]);
export type Feedback = z.infer<typeof Feedback>;

const stringValidation = z
  .string()
  .transform((s) => s.trim())
  .pipe(z.string().min(3, { message: "errors.required" }));


const emailValidation = z.
string()
.trim()
.min(1, { message: "errors.email.required" })
.email({ message: "errors.email.invalid" })
.transform((v)=>v.toLocaleLowerCase())

export const ContactSchema =  z.object({
    name: stringValidation,
    email: emailValidation,
    message: stringValidation,
    feedback: Feedback.default("one")
})


export type ContactInput = z.infer<typeof ContactSchema>;
export type ContactDto = ContactInput;


export function toContactDTO(raw: unknown):{data?:ContactDto, errors?:z.ZodFlattenedError<ContactInput>}{

const result = ContactSchema.safeParse(raw);
if(!result.success){
    return {errors: result.error.flatten()}
}
return {data: result.data}
}


