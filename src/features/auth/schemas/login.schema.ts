import { z } from 'zod';

export const LoginSchema = z.object({
    email: z.string().email({ message: "Invalid email address / Correo inválido" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters / La contraseña debe tener al menos 6 caracteres" }),
});

export type LoginInput = z.infer<typeof LoginSchema>;
