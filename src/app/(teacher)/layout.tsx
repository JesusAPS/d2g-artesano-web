import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Role } from '@prisma/client';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { LogOut, LayoutDashboard, ListVideo, PlusCircle } from 'lucide-react';
import { signOut } from '@/auth';
// Note: signOut in server component might need a client component for the button or a server action.
// For layout, we'll just check auth.

export default async function TeacherLayout({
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

    if (!user || (user.role !== Role.ADMIN && user.role !== Role.INSTRUCTOR)) {
        redirect('/dashboard'); // Redirect unauthorized users to student dashboard
    }

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center">
                    <div className="mr-4 hidden md:flex">
                        <Link href="/teacher/courses" className="mr-6 flex items-center space-x-2">
                            <span className="hidden font-bold sm:inline-block">
                                D2G Instructor
                            </span>
                        </Link>
                        <nav className="flex items-center space-x-6 text-sm font-medium">
                            <Link href="/teacher/courses" className="transition-colors hover:text-foreground/80 text-foreground">
                                Courses
                            </Link>
                            <Link href="/dashboard" className="transition-colors hover:text-foreground/80 text-muted-foreground">
                                Student View
                            </Link>
                        </nav>
                    </div>
                    <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                        <nav className="flex items-center gap-4">
                            <span className="text-sm text-muted-foreground">
                                {user.name} ({user.role})
                            </span>
                            <form action={async () => {
                                'use server';
                                await signOut({ redirectTo: '/login' });
                            }}>
                                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-red-400">
                                    <LogOut className="h-4 w-4" />
                                    Cerrar Sesión
                                </Button>
                            </form>
                        </nav>
                    </div>
                </div>
            </header>
            <main className="flex-1 container py-6">
                {children}
            </main>
        </div>
    );
}
