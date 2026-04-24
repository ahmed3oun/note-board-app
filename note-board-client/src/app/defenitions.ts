import { COLORS } from "@/types";
import { z } from "zod";


export const SignupFormSchema = z.object({
    fullname: z
        .string()
        .min(2, { message: 'FullName must be at least 2 characters long.' })
        .max(100, { message: 'FullName must be at most 100 characters long.' })
        .trim(),
    email: z
        .string()
        .email({ message: 'Please enter a valid email.' })
        .trim(),
    password: z
        .string()
        .min(6, { message: 'Password must be at least 6 characters long.' })
        .max(100, { message: 'Password must be at most 100 characters long.' })
        // .regex(/[a-zA-Z]/, { message: 'Password must contain at least one letter.' })
        // .regex(/[0-9]/, { message: 'Password must contain at least one number.' })
        // .regex(/[^a-zA-Z0-9]/, {
        //     message: 'Password must contain at least one special character.',
        // })
        .trim(),
})

export const LoginFormSchema = z.object({
    email: z.string()
        .email({ message: 'Please enter a valid email.' }),
    password: z.string()
        .min(6, { message: 'Password must be at least 6 characters long.' })
        .max(100, { message: 'Password must be at most 100 characters long.' }),
});

export type LoginFormValues = z.infer<typeof LoginFormSchema>;
export type SignupFormValues = z.infer<typeof SignupFormSchema>;

export const noteSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
//   content: z.string().optional(),
  content: z.string().min(1,'Content is required'),
  color: z.enum(COLORS /*as  [Color, ...Color[]] */),
  position: z.string().min(1,'Position is required'),
});

export type NoteFormValues = z.infer<typeof noteSchema>;


