'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

// Define the state type for the form
// Definir el tipo de estado para el formulario
export type LoginState = {
    errors?: {
        email?: string[];
        password?: string[];
        form?: string[];
    };
    message?: string | null;
};

export async function login(prevState: LoginState | undefined, formData: FormData): Promise<LoginState | undefined> {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
        await signIn('credentials', {
            email,
            password,
            redirectTo: '/dashboard',
        });
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return {
                        message: 'Invalid credentials. / Credenciales inválidas.',
                    };
                default:
                    return {
                        message: 'Something went wrong. / Algo salió mal.',
                    };
            }
        }
        throw error;
    }
}
