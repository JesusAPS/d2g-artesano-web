'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/shared/ui/card';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { Label } from '@/shared/ui/label';
import { updateSystemSettings } from '@/features/admin/actions/settings';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { Settings, Save, AlertTriangle } from 'lucide-react';

export default function AdminSettingsPage() {
    const [isPending, startTransition] = useTransition();

    const handleSubmit = async (formData: FormData) => {
        startTransition(async () => {
            const result = await updateSystemSettings(formData);
            if (result.success) {
                toast.success(result.message);
            }
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl">
            <h1 className="text-3xl font-bold flex items-center gap-2">
                <Settings className="w-8 h-8" />
                Configuración del Sistema
            </h1>

            <form action={handleSubmit}>
                <Card className="bg-card/30 border-white/10 mb-8">
                    <CardHeader>
                        <CardTitle>Ajustes Generales</CardTitle>
                        <CardDescription>Configuración básica para la plataforma.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="siteName">Nombre del Sitio</Label>
                            <Input
                                id="siteName"
                                name="siteName"
                                defaultValue="D2G Artesano V2"
                                className="bg-background/50"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="supportEmail">Email de Soporte</Label>
                            <Input
                                id="supportEmail"
                                name="supportEmail"
                                defaultValue="support@d2g.com"
                                className="bg-background/50"
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-card/30 border-white/10 border-l-4 border-l-yellow-500 mb-8">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-yellow-500">
                            <AlertTriangle className="w-5 h-5" />
                            Zona de Peligro / Funcionalidades
                        </CardTitle>
                        <CardDescription>Control de características críticas del sistema.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-white/5">
                            <div>
                                <h4 className="font-medium">Modo Mantenimiento</h4>
                                <p className="text-sm text-muted-foreground">Deshabilitar acceso para no-admins.</p>
                            </div>
                            <div className="flex items-center h-6">
                                <input
                                    type="checkbox"
                                    name="maintenanceMode"
                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-white/5">
                            <div>
                                <h4 className="font-medium">Permitir Registro</h4>
                                <p className="text-sm text-muted-foreground">Nuevos usuarios pueden registrarse.</p>
                            </div>
                            <div className="flex items-center h-6">
                                <input
                                    type="checkbox"
                                    name="allowRegistration"
                                    defaultChecked
                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isPending} className="ml-auto">
                            <Save className="w-4 h-4 mr-2" />
                            {isPending ? 'Guardando...' : 'Guardar Cambios'}
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
