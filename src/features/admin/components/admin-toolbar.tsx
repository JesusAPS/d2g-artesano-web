import { auth } from '@/auth';
import { Button } from '@/shared/ui/button';
import { ShieldCheck, PlusCircle, LayoutDashboard, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export async function AdminToolbar() {
    const session = await auth();

    if (session?.user?.role !== 'ADMIN') {
        return null; // Don't render anything if not admin
    }

    return (
        <div className="fixed top-0 left-0 w-full h-10 bg-zinc-900 border-b border-white/10 z-[100] flex items-center justify-between px-4 text-xs font-medium text-white shadow-md">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-red-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Modo Administrador</span>
                </div>
                <div className="h-4 w-px bg-white/10" />
                <nav className="flex items-center gap-3">
                    <Link href="/admin" className="hover:text-primary transition-colors flex items-center gap-1.5">
                        <LayoutDashboard className="w-3.5 h-3.5" />
                        Panel
                    </Link>
                    <Link href="/admin/analytics" className="hover:text-primary transition-colors flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5" />
                        Analíticas
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-3">
                <Link href="/admin/courses">
                    <Button size="sm" variant="ghost" className="h-7 px-2 text-xs hover:bg-white/10">
                        <PlusCircle className="w-3.5 h-3.5 mr-1.5" />
                        Crear Curso
                    </Button>
                </Link>
            </div>
        </div>
    );
}
