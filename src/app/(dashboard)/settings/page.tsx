import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Textarea } from '@/shared/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/shared/ui/card';
import { updateProfile } from '@/features/users/actions/update-profile';
import { AvatarForm } from '@/features/users/components/avatar-form';


export default async function SettingsPage() {
    const session = await auth();
    if (!session?.user?.email) redirect('/login');

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { zodiacSign: true }
    });

    if (!user) redirect('/login');

    const formattedDate = user.dateOfBirth
        ? user.dateOfBirth.toISOString().split('T')[0]
        : '';

    return (
        <div className="max-w-2xl mx-auto space-y-8 pb-10">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                Configuration / Configuración
            </h1>

            <Card className="bg-card/20 border-white/10 backdrop-blur-md shadow-[0_0_30px_rgba(99,102,241,0.1)]">
                <CardHeader className="border-b border-white/5 pb-6">
                    <CardTitle className="flex items-center gap-2">
                        <span>👤</span> Profile Information / Información de Perfil
                    </CardTitle>
                    <CardDescription>Update your public profile details and cosmic identity.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                    <form action={updateProfile} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Name / Nombre</Label>
                                <Input
                                    name="name"
                                    defaultValue={user.name || ''}
                                    className="bg-black/20 border-white/10 focus:bg-black/40"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Date of Birth / Fecha de Nacimiento</Label>
                                <Input
                                    type="date"
                                    name="dateOfBirth"
                                    defaultValue={formattedDate}
                                    className="bg-black/20 border-white/10 focus:bg-black/40"
                                />
                                <div className="text-[10px] text-primary/80">
                                    * Recalculates Zodiac Sign automatically.
                                </div>
                            </div>
                        </div>

                        <AvatarForm currentImage={user.image} />

                        <div className="space-y-2">
                            <Label>Bio / Biografía</Label>
                            <Textarea
                                name="bio"
                                defaultValue={user.bio || ''}
                                placeholder="Tell us about yourself and your spiritual journey..."
                                className="bg-black/20 border-white/10 focus:bg-black/40 min-h-[120px]"
                            />
                        </div>

                        <div className="pt-4 border-t border-white/5 flex justify-end">
                            <Button type="submit" className="w-full md:w-auto shadow-lg shadow-primary/20">
                                Save Changes / Guardar Cambios
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <Card className="bg-card/10 border-white/5 opacity-60 hover:opacity-100 transition-opacity">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <span>🛡️</span> Security / Seguridad
                    </CardTitle>
                    <CardDescription>Manage your account security.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" disabled className="w-full border-dashed">
                        Change Password (Coming Soon)
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
