import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
import { redirect } from 'next/navigation';
import { enrollInCourse } from '@/features/courses/actions/enroll.action';
import Link from 'next/link';
import { PlayCircle, Lock, CheckCircle } from 'lucide-react';

export default async function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = await params;
    const session = await auth();

    if (!session?.user?.email) {
        redirect('/login');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user) {
        redirect('/login');
    }

    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
            modules: {
                include: {
                    lessons: {
                        orderBy: { order: 'asc' }
                    }
                },
                orderBy: { order: 'asc' }
            }
        }
    });

    if (!course) {
        return <div>Course not found / Curso no encontrado</div>;
    }

    // Check enrollment
    const enrollment = await prisma.enrollment.findUnique({
        where: {
            userId_courseId: {
                userId: user.id,
                courseId: courseId,
            }
        }
    });

    const isEnrolled = !!enrollment;

    async function handleEnroll() {
        'use server';
        await enrollInCourse(courseId);
    }

    return (
        <div className="space-y-8 pb-20">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-card/30 backdrop-blur-md">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 mix-blend-overlay" />
                <div className="p-8 md:p-12 relative z-10 flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-32 h-32 md:w-48 md:h-48 bg-black/40 rounded-2xl flex items-center justify-center text-6xl shrink-0 shadow-2xl border border-white/5">
                        📚
                    </div>
                    <div className="space-y-4 flex-1">
                        <div className="space-y-2">
                            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-lg">
                                {course.title}
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground/90 max-w-2xl">
                                {course.description}
                            </p>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            {isEnrolled ? (
                                <Link href={`/courses/${course.id}/lessons/${course.modules[0]?.lessons[0]?.id || ''}`}>
                                    <Button size="lg" className="font-bold text-lg px-8 shadow-primary/25 shadow-lg">
                                        Continue Learning / Continuar
                                        <PlayCircle className="ml-2 w-5 h-5" />
                                    </Button>
                                </Link>
                            ) : (
                                <form action={handleEnroll}>
                                    <Button size="lg" className="font-bold text-lg px-8 shadow-primary/25 shadow-lg">
                                        Enroll Now / Inscribirse
                                    </Button>
                                </form>
                            )}
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium">
                                Level: {course.level}
                            </div>
                            {user.role === 'ADMIN' && (
                                <Link href={`/admin/courses/${course.id}`}>
                                    <Button size="lg" variant="secondary" className="font-bold text-lg px-8 shadow-lg border border-white/20">
                                        ✏️ Edit Course
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modules Section */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold border-b border-white/10 pb-4">
                    Course Content / Contenido del Curso
                </h2>

                <div className="grid gap-4">
                    {course.modules.length === 0 && (
                        <div className="text-center py-10 opacity-50 italic">
                            No modules yet. / Aún no hay módulos.
                        </div>
                    )}

                    {course.modules.map((module) => (
                        <Card key={module.id} className="bg-card/20 border-white/5 overflow-hidden">
                            <CardHeader className="bg-white/5 py-4 px-6 border-b border-white/5">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <span className="opacity-50">#{module.order}</span> {module.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y divide-white/5">
                                    {module.lessons.map((lesson) => (
                                        <div key={lesson.id} className="p-4 px-6 flex items-center justify-between hover:bg-white/5 transition-colors group">
                                            <div className="flex items-center gap-3">
                                                {isEnrolled ? (
                                                    <PlayCircle className="w-5 h-5 text-primary opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                                ) : lesson.isFree ? (
                                                    <PlayCircle className="w-5 h-5 text-green-400" />
                                                ) : (
                                                    <Lock className="w-4 h-4 text-muted-foreground" />
                                                )}
                                                <span className={!isEnrolled && !lesson.isFree ? 'opacity-60' : ''}>
                                                    {lesson.title}
                                                </span>
                                            </div>
                                            <span className="text-xs text-muted-foreground font-mono">
                                                {lesson.duration} min
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
