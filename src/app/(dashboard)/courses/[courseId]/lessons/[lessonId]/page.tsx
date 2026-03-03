import { prisma } from '@/shared/lib/prisma';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { CheckCircle, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { toggleLessonProgress } from '@/features/courses/actions/progress.action';
import { CourseSidebar } from '@/features/courses/components/course-sidebar';
import { VideoPlayer } from '@/features/courses/components/video-player';
import Link from 'next/link';

export default async function LessonPage({
    params
}: {
    params: Promise<{ courseId: string; lessonId: string }>
}) {
    const { courseId, lessonId } = await params;
    const session = await auth();

    if (!session?.user?.email) {
        return redirect("/");
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user) {
        return redirect("/");
    }

    // 1. Get Course with Full Hierarchy for Sidebar
    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
            modules: {
                orderBy: { order: 'asc' },
                include: {
                    lessons: {
                        orderBy: { order: 'asc' },
                        include: {
                            progress: true // We need this to show checks in sidebar
                        }
                    }
                }
            }
        }
    });

    if (!course) {
        return redirect("/");
    }

    // 2. Get Current Lesson Data
    const lesson = await prisma.lesson.findUnique({
        where: { id: lessonId },
        include: {
            module: {
                include: {
                    course: true
                }
            },
            progress: {
                where: {
                    userId: user.id
                }
            }
        }
    });

    if (!lesson) {
        return redirect(`/courses/${courseId}`);
    }

    // 3. Navigation Logic (Next/Prev)
    // Flatten lessons to find indices easily
    const allLessons = course.modules.flatMap(m => m.lessons);
    const currentLessonIndex = allLessons.findIndex(l => l.id === lessonId);

    const prevLesson = currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null;
    const nextLesson = currentLessonIndex < allLessons.length - 1 ? allLessons[currentLessonIndex + 1] : null;

    const isCompleted = lesson.progress.length > 0 && lesson.progress[0].completed;

    async function handleToggleProgress() {
        'use server';
        if (!lesson) return;
        await toggleLessonProgress(lesson.id, !isCompleted);
    }

    return (
        <div className="flex h-full min-h-[calc(100vh-80px)]">
            {/* Sidebar (Desktop) */}
            <div className="hidden md:flex w-80 flex-col fixed inset-y-0 z-50 mt-[65px]">
                <CourseSidebar course={course} studentId={user.id} />
            </div>

            {/* Main Content */}
            <main className="md:pl-80 flex-1 h-full">
                <div className="max-w-4xl mx-auto p-6 md:p-10 space-y-8">

                    {/* Video Player */}
                    <VideoPlayer
                        videoUrl={lesson.videoUrl}
                        title={lesson.title}
                    />

                    {/* Lesson Header */}
                    <div className="space-y-4 border-b border-white/10 pb-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1>
                                {user.role === 'ADMIN' && (
                                    <Link href={`/admin/courses/${courseId}/lessons/${lessonId}`}>
                                        <Button size="sm" variant="outline" className="h-8 text-xs border-white/20 hover:bg-white/10">
                                            ✏️ Edit Lesson
                                        </Button>
                                    </Link>
                                )}
                            </div>
                            {isCompleted && (
                                <div className="text-green-400 flex items-center gap-2 text-sm font-medium px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                                    <CheckCircle className="w-4 h-4" /> Completed
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                                📚 Module {lesson.module.order}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                ⏱️ {lesson.duration} min
                            </span>
                        </div>
                    </div>

                    {/* Markdown Content */}
                    <div className="prose prose-invert max-w-none prose-lg">
                        {lesson.content ? (
                            <p>{lesson.content}</p>
                        ) : (
                            <p className="text-muted-foreground italic">No additional text content.</p>
                        )}
                    </div>

                    {/* Navigation Footer */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
                        {/* Prev Button */}
                        {prevLesson ? (
                            <Link href={`/courses/${courseId}/lessons/${prevLesson.id}`} className="w-full sm:w-auto">
                                <Button variant="ghost" className="w-full sm:w-auto">
                                    <ChevronLeft className="mr-2 w-4 h-4" />
                                    <span className="truncate max-w-[150px]">{prevLesson.title}</span>
                                </Button>
                            </Link>
                        ) : (
                            <Button variant="ghost" disabled className="w-full sm:w-auto opacity-50">
                                <ChevronLeft className="mr-2 w-4 h-4" /> Previous
                            </Button>
                        )}

                        {/* Completion Button */}
                        <form action={handleToggleProgress} className="w-full sm:w-auto">
                            <Button
                                size="lg"
                                className={isCompleted
                                    ? "w-full sm:w-auto bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/50"
                                    : "w-full sm:w-auto bg-primary text-primary-foreground shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                                }
                            >
                                {isCompleted ? "Mark as Incomplete" : "Mark as Complete"}
                                <CheckCircle className={`ml-2 w-5 h-5 ${isCompleted ? "fill-green-400 text-black" : ""}`} />
                            </Button>
                        </form>

                        {/* Next Button */}
                        {nextLesson ? (
                            <Link href={`/courses/${courseId}/lessons/${nextLesson.id}`} className="w-full sm:w-auto">
                                <Button variant="ghost" className="w-full sm:w-auto">
                                    <span className="truncate max-w-[150px]">{nextLesson.title}</span>
                                    <ChevronRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                        ) : (
                            <Button variant="ghost" disabled className="w-full sm:w-auto opacity-50">
                                Next <ChevronRight className="ml-2 w-4 h-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
