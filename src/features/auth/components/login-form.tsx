'use client';

import { useActionState } from 'react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/ui/card';
import { login, LoginState } from '../actions/login.action';
import Link from 'next/link';

export function LoginForm() {
    const initialState: LoginState = { message: null, errors: {} };
    // useActionState is the new hook in React 19 (formerly useFormState)
    // useActionState es el nuevo hook en React 19 (anteriormente useFormState)
    const [state, formAction, isPending] = useActionState(login, initialState);

    return (
        <Card className="w-full max-w-sm mx-auto border-primary/20 bg-card/60 backdrop-blur-xl">
            <CardHeader>
                <CardTitle className="text-2xl text-center text-primary">D2G Artesano</CardTitle>
                <CardDescription className="text-center text-muted-foreground">
                    Enter your credentials to access the cosmos.
                    <br />
                    Ingresa tus credenciales para acceder al cosmos.
                </CardDescription>
            </CardHeader>
            <form action={formAction}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email / Correo</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="admin@d2g.com"
                            required
                            className="bg-background/40 border-primary/10 focus:border-primary/50"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password / Contraseña</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="bg-background/40 border-primary/10 focus:border-primary/50"
                        />
                    </div>
                    {state?.message && (
                        <div className="text-sm font-medium text-destructive text-center p-2 rounded-md bg-destructive/10 border border-destructive/20">
                            {state.message}
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                    <Button className="w-full font-bold tracking-wide" disabled={isPending}>
                        {isPending ? 'Connecting... / Conectando...' : 'Sign In / Iniciar Sesión'}
                    </Button>

                    <div className="text-center text-sm">
                        <span className="text-muted-foreground">Don't have an account? / ¿No tienes cuenta? </span>
                        <Link href="/register" className="text-primary hover:underline font-medium">
                            Register / Regístrate
                        </Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    );
}
