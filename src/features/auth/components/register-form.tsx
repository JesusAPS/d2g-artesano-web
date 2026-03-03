'use client';

import { useActionState } from 'react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/ui/card';
import { register, RegisterState } from '../actions/register.action';
import Link from 'next/link';

export function RegisterForm() {
    const initialState: RegisterState = { message: null, errors: {} };
    const [state, formAction, isPending] = useActionState(register, initialState);

    return (
        <Card className="w-full max-w-sm mx-auto border-primary/20 bg-card/60 backdrop-blur-xl">
            <CardHeader>
                <CardTitle className="text-2xl text-center text-primary">Unirte al Círculo</CardTitle>
                <CardDescription className="text-center text-muted-foreground">
                    Create your account to start your journey.
                    <br />
                    Crea tu cuenta para comenzar tu viaje.
                </CardDescription>
            </CardHeader>
            <form action={formAction}>
                <CardContent className="space-y-4">
                    {/* Name Field */}
                    <div className="space-y-2">
                        <Label htmlFor="name">Name / Nombre</Label>
                        <Input
                            id="name"
                            name="name"
                            placeholder="Tu Nombre"
                            required
                            className="bg-background/40 border-primary/10 focus:border-primary/50"
                        />
                        {state?.errors?.name && (
                            <p className="text-sm text-destructive">{state.errors.name[0]}</p>
                        )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email / Correo</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="tu@email.com"
                            required
                            className="bg-background/40 border-primary/10 focus:border-primary/50"
                        />
                        {state?.errors?.email && (
                            <p className="text-sm text-destructive">{state.errors.email[0]}</p>
                        )}
                    </div>

                    {/* Date of Birth Field */}
                    <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth / Fecha de Nacimiento</Label>
                        <Input
                            id="dateOfBirth"
                            name="dateOfBirth"
                            type="date"
                            required
                            className="bg-background/40 border-primary/10 focus:border-primary/50"
                        />
                        {state?.errors?.dateOfBirth && (
                            <p className="text-sm text-destructive">{state.errors.dateOfBirth[0]}</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <Label htmlFor="password">Password / Contraseña</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="bg-background/40 border-primary/10 focus:border-primary/50"
                        />
                        {state?.errors?.password && (
                            <p className="text-sm text-destructive">{state.errors.password[0]}</p>
                        )}
                    </div>

                    {state?.message && (
                        <div className="text-sm font-medium text-destructive text-center p-2 rounded-md bg-destructive/10 border border-destructive/20">
                            {state.message}
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                    <Button className="w-full font-bold tracking-wide" disabled={isPending}>
                        {isPending ? 'Creating Account... / Creando Cuenta...' : 'Register / Registrarse'}
                    </Button>

                    <div className="text-center text-sm">
                        <span className="text-muted-foreground">Already have an account? / ¿Ya tienes cuenta? </span>
                        <Link href="/login" className="text-primary hover:underline font-medium">
                            Log In / Ingresar
                        </Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    );
}
