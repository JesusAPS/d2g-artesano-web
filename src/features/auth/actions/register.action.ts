'use server';

import { registerStudent } from '@/features/auth/services/auth.service';
import { RegisterSchema } from '@/features/auth/schemas/register.schema';
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

export type RegisterState = {
    errors?: {
        name?: string[];
        email?: string[];
        password?: string[];
        dateOfBirth?: string[];
    };
    message?: string | null;
};

export async function register(prevState: RegisterState | undefined, formData: FormData): Promise<RegisterState | undefined> {
    const validatedFields = RegisterSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        dateOfBirth: formData.get('dateOfBirth'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields or Invalid Data. / Campos faltantes o datos inválidos.',
        };
    }

    const { name, email, password, dateOfBirth } = validatedFields.data;

    try {
        await registerStudent({
            name,
            email,
            password,
            dateOfBirth: new Date(dateOfBirth)
        });

        // Auto-Login after registration
        // Auto-Login después del registro
        await signIn('credentials', {
            email,
            password,
            redirectTo: '/dashboard',
        });

    } catch (error) {
        if (error instanceof Error) {
            if (error.message.includes('User already exists')) {
                return {
                    message: 'Email already in use. / El correo ya está en uso.',
                };
            }
        }

        if (error instanceof AuthError) {
            // Let NextAuth handle its own errors (like redirects)
            // Dejar que NextAuth maneje sus propios errores
            throw error;
        }

        console.error('Registration error:', error);
        return {
            message: 'Something went wrong. / Algo salió mal.',
        };
    }
}
