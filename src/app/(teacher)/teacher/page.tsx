import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { PlusCircle, BookOpen, Users, BarChart } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';

// Separated component for data-heavy sections
async function TeacherStatsAndCourses({ email }: { email: string }) {
    const user = await prisma.user.findUnique({
        where: { email },
        include: { coursesTaught: { include: { enrollments: true } } }
    });

    if (!user) return null;

    const totalCourses = user.coursesTaught.length;
    const totalStudents = user.coursesTaught.reduce((acc, course) => acc + course.enrollments.length, 0);

    return (
        <>
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Mis Cursos</CardTitle>
                        <BookOpen className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalCourses}</div>
                    </CardContent>
                </Card>
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Estudiantes</CardTitle>
                        <Users className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalStudents}</div>
                    </CardContent>
                </Card>
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ingresos Estimados</CardTitle>
                        <BarChart className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$0.00</div>
                        <p className="text-xs text-muted-foreground">Próximamente</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Courses List */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Mis Cursos Recientes</h2>
                {user.coursesTaught.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-white/10 rounded-lg bg-white/5">
                        <p className="text-muted-foreground mb-4">No has creado ningún curso todavía.</p>
                        <Link href="/teacher/create">
                            <Button variant="outline">Comenzar Ahora</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {user.coursesTaught.map((course) => (
                            <Link key={course.id} href={`/teacher/courses/${course.id}`}>
                                <Card className="hover:bg-white/5 transition-colors cursor-pointer border-white/10 h-full">
                                    <CardHeader>
                                        <CardTitle className="line-clamp-1">{course.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex justify-between text-sm text-muted-foreground">
                                            <span>
                                                {course.isPublished ? (
                                                    <span className="text-green-400">Publicado</span>
                                                ) : (
                                                    <span className="text-yellow-400">Borrador</span>
                                                )}
                                            </span>
                                            <span>${course.price}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

function StatsAndCoursesSkeleton() {
    return (
        <div className="space-y-8 animate-pulse">
            <div className="grid gap-4 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="bg-card/30 border-white/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <div className="h-4 w-24 bg-white/10 rounded"></div>
                            <div className="h-4 w-4 bg-white/10 rounded-full"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-8 w-16 bg-white/10 rounded mt-2"></div>
                            <div className="h-3 w-20 bg-white/10 rounded mt-2"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="space-y-4">
                <div className="h-7 w-48 bg-white/10 rounded"></div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="bg-card/30 border-white/10">
                            <CardHeader>
                                <div className="h-6 w-3/4 bg-white/10 rounded"></div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-between">
                                    <div className="h-4 w-16 bg-white/10 rounded"></div>
                                    <div className="h-4 w-12 bg-white/10 rounded"></div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default async function TeacherDashboardPage() {
    const session = await auth();

    if (!session?.user?.email) {
        return redirect('/');
    }

    if (session.user.role !== 'INSTRUCTOR' && session.user.role !== 'ADMIN') {
        return redirect('/dashboard');
    }

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Panel de Instructor</h1>
                    <p className="text-muted-foreground">Bienvenido, {session.user.name}. Aquí tienes el resumen de tu enseñanza.</p>
                </div>
                <Link href="/teacher/create">
                    <Button className="gap-2">
                        <PlusCircle className="w-4 h-4" /> Crear Nuevo Curso
                    </Button>
                </Link>
            </div>

            <Suspense fallback={<StatsAndCoursesSkeleton />}>
                <TeacherStatsAndCourses email={session.user.email} />
            </Suspense>
        </div>
    );
}
