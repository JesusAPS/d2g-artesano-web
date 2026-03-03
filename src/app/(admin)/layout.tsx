import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Role } from '@prisma/client';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { LayoutDashboard, Users, ShieldAlert, LogOut, BookOpen, BarChart3, DollarSign, FileText, Settings } from 'lucide-react';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user?.email) {
        redirect('/login');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user || user.role !== Role.ADMIN) {
        redirect('/dashboard');
    }

    return (
        <div className="flex min-h-screen">
            {/* Admin Sidebar */}
            <aside className="w-64 bg-card/50 border-r border-white/10 hidden md:flex flex-col">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShieldAlert className="w-6 h-6 text-red-500" />
                        Panel Admin
                    </h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Resumen
                        </Button>
                    </Link>
                    <Link href="/admin/users">
                        <Button variant="ghost" className="w-full justify-start">
                            <Users className="mr-2 h-4 w-4" />
                            Gestión de Usuarios
                        </Button>
                    </Link>
                    <Link href="/admin/orders">
                        <Button variant="ghost" className="w-full justify-start">
                            <span className="mr-2">💳</span>
                            Pedidos
                        </Button>
                    </Link>
                    <Link href="/admin/courses">
                        <Button variant="ghost" className="w-full justify-start">
                            <BookOpen className="mr-2 h-4 w-4" />
                            Gestión de Cursos
                        </Button>
                    </Link>
                    <div className="pt-4 pb-2">
                        <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Estadísticas
                        </p>
                    </div>
                    <Link href="/admin/analytics">
                        <Button variant="ghost" className="w-full justify-start">
                            <BarChart3 className="mr-2 h-4 w-4" />
                            Analíticas
                        </Button>
                    </Link>
                    <Link href="/admin/finance">
                        <Button variant="ghost" className="w-full justify-start">
                            <DollarSign className="mr-2 h-4 w-4" />
                            Finanzas
                        </Button>
                    </Link>
                    <div className="pt-4 pb-2">
                        <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Sistema
                        </p>
                    </div>
                    <Link href="/admin/audit">
                        <Button variant="ghost" className="w-full justify-start">
                            <FileText className="mr-2 h-4 w-4" />
                            Auditoría
                        </Button>
                    </Link>
                    <Link href="/admin/settings">
                        <Button variant="ghost" className="w-full justify-start">
                            <Settings className="mr-2 h-4 w-4" />
                            Configuración
                        </Button>
                    </Link>
                </nav>
                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 px-2 mb-4">
                        <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-xs font-bold text-red-500">
                            AD
                        </div>
                        <div className="text-sm">
                            <p className="font-medium">Administrador</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                    <Link href="/dashboard">
                        <Button variant="outline" size="sm" className="w-full">
                            Salir a la App
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 border-b border-white/10 flex items-center px-6 justify-between bg-card/20 md:hidden">
                    <span className="font-bold">Panel Admin</span>
                    <Link href="/dashboard">Salir</Link>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
