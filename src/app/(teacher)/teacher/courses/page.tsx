import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/card';
import { PlusCircle } from 'lucide-react';

export default async function TeacherCoursesPage() {
    const session = await auth();
    if (!session?.user?.email) redirect('/login');

    const courses = await prisma.course.findMany({
        where: {
            instructor: { email: session.user.email }
        },
        orderBy: { createdAt: 'desc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">My Courses / Mis Cursos</h1>
                <Link href="/teacher/create">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Course / Nuevo Curso
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <Link key={course.id} href={`/teacher/courses/${course.id}`}>
                        <Card className="hover:border-primary/50 transition-colors cursor-pointer bg-card/20 border-white/5">
                            <CardHeader>
                                <CardTitle className="line-clamp-1">{course.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-sm text-muted-foreground">
                                    {course.isPublished ? (
                                        <span className="text-green-500 font-medium">Published / Publicado</span>
                                    ) : (
                                        <span className="text-yellow-500 font-medium">Draft / Borrador</span>
                                    )}
                                </div>
                                <div className="mt-2 text-xs opacity-50">
                                    {course.price === 0 ? 'Free' : `$${course.price}`}
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
                {courses.length === 0 && (
                    <div className="col-span-full text-center py-10 opacity-50 italic">
                        No courses found. Start creating! <br /> No se encontraron cursos. ¡Empieza a crear!
                    </div>
                )}
            </div>
        </div>
    );
}
