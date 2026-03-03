import { prisma } from '@/shared/lib/prisma';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/card';
import { Users, BookOpen, GraduationCap } from 'lucide-react';
import { Suspense } from 'react';

async function AdminStats() {
    // Fetch basic stats
    const [userCount, courseCount, enrollmentCount, instructorCount] = await Promise.all([
        prisma.user.count(),
        prisma.course.count(),
        prisma.enrollment.count(),
        prisma.user.count({ where: { role: 'INSTRUCTOR' } })
    ]);

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-card/30 border-white/10">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total de Usuarios</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{userCount}</div>
                    <p className="text-xs text-muted-foreground">
                        {instructorCount} Instructores
                    </p>
                </CardContent>
            </Card>

            <Card className="bg-card/30 border-white/10">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Cursos Publicados</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{courseCount}</div>
                    <p className="text-xs text-muted-foreground">
                        Contenido activo
                    </p>
                </CardContent>
            </Card>

            <Card className="bg-card/30 border-white/10">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Inscripciones</CardTitle>
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{enrollmentCount}</div>
                    <p className="text-xs text-muted-foreground">
                        Conexiones de estudiantes
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

function AdminStatsSkeleton() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-card/30 border-white/10 animate-pulse">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div className="h-4 w-32 bg-white/10 rounded"></div>
                        <div className="h-4 w-4 bg-white/10 rounded-full"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="h-8 w-16 bg-white/10 rounded mt-2"></div>
                        <div className="h-3 w-24 bg-white/10 rounded mt-2"></div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Resumen del Dashboard</h1>

            <Suspense fallback={<AdminStatsSkeleton />}>
                <AdminStats />
            </Suspense>
        </div>
    );
}
