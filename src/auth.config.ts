import type { NextAuthConfig } from 'next-auth';

// Configuración principal de NextAuth (sin adaptadores de base de datos todavía)
// Este archivo se usa en el Middleware para proteger rutas sin cargar Prisma (Edge compatibility)

export const authConfig = {
    // Personalized pages
    // Páginas personalizadas
    pages: {
        signIn: '/login',
    },
    callbacks: {
        // Middleware logic check
        // Verificación de lógica en Middleware
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
            const isOnAdmin = nextUrl.pathname.startsWith('/admin');
            const isOnTeacher = nextUrl.pathname.startsWith('/teacher');

            // 1. Proteger rutas: Si el usuario intenta entrar a un panel sin estar logueado, lo bloqueamos.
            if (isOnDashboard || isOnAdmin || isOnTeacher) {
                if (!isLoggedIn) return false;
                return true;
            }

            // 2. Redirección inteligente: Si un usuario logueado va a "/login", lo mandamos a su panel correspondiente.
            if (isLoggedIn && nextUrl.pathname === '/login') {
                if (auth.user?.role === 'ADMIN') {
                    return Response.redirect(new URL('/admin', nextUrl));
                }
                if (auth.user?.role === 'INSTRUCTOR') {
                    return Response.redirect(new URL('/teacher', nextUrl));
                }
                return Response.redirect(new URL('/dashboard', nextUrl));
            }

            return true;
        },
        // Callback para enriquecer el token JWT temporal con el rol del usuario
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
        // Callback para pasar los datos del token JWT a la sesión activa en el cliente
        async session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub;
            }
            if (token.role && session.user) {
                session.user.role = token.role;
            }
            return session;
        }
    },
    providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
