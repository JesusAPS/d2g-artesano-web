import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { LoginSchema } from '@/features/auth/schemas/login.schema';
import { verifyCredentials } from '@/features/auth/services/auth.service';

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            // Credentials authentication logic
            // Lógica de autenticación con credenciales
            async authorize(credentials) {
                const parsedCredentials = LoginSchema.safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;
                    const user = await verifyCredentials(email, password);
                    if (user) return user;
                }

                console.log('Invalid credentials');
                return null;
            },
        }),
    ],
});
