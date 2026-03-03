import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import Link from 'next/link';
import { ArrowLeft, Eye, LayoutDashboard, Video, File, Trash } from 'lucide-react';
import { VideoForm } from '@/features/teacher/components/video-form';
import { updateLesson } from '@/features/teacher/actions/lessons';

export default async function LessonIdPage({
    params
}: {
    params: Promise<{ courseId: string; lessonId: string }>
}) {
    const { courseId, lessonId } = await params;
    const session = await auth();

    if (!session?.user?.email) redirect('/login');

    const lesson = await prisma.lesson.findUnique({
        where: { id: lessonId },
        include: { module: { include: { course: { include: { instructor: true } } } } }
    });

    if (!lesson || lesson.module.course.instructor.email !== session.user.email) {
        redirect('/teacher/courses');
    }

    const requiredFields = [
        lesson.title,
        lesson.description,
        lesson.videoUrl
    ];

    const totalFields = requiredFields.length;
    const completedFields = requiredFields.filter(Boolean).length;
    const completionText = `(${completedFields}/${totalFields})`;

    return (
        <div className="p-6">
            <div className="flex items-center justify-between">
                <div className="w-full">
                    <Link
                        href={`/teacher/courses/${courseId}`}
                        className="flex items-center text-sm hover:opacity-75 transition mb-6"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to course setup
                    </Link>
                    <div className="flex items-center justify-between w-full">
                        <div className="flex flex-col gap-y-2">
                            <h1 className="text-2xl font-bold">
                                Lesson Config / Configurar Lección
                            </h1>
                            <span className="text-sm text-muted-foreground">
                                Complete fields {completionText}
                            </span>
                        </div>
                        {/* Actions placeholder (Publish/Unpublish) */}
                        <div className="flex items-center gap-x-2">
                            <Button variant="ghost" disabled>
                                {lesson.isFree ? "Free Preview" : "Private"}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
                <div className="space-y-4">
                    <div>
                        <div className="flex items-center gap-x-2">
                            <LayoutDashboard className="h-5 w-5 bg-purple-500/10 text-purple-500 rounded-md p-0.5" />
                            <h2 className="text-xl">
                                Customize Lesson
                            </h2>
                        </div>
                        {/* Title Form (Simplified) */}
                        <Card className="mt-4 bg-card/20 border-white/5 p-4">
                            <div className="font-medium">Lesson Title / Título</div>
                            <form action={async (formData) => {
                                'use server';
                                const title = formData.get('title') as string;
                                await updateLesson(lessonId, { title });
                            }} className="mt-2 flex gap-2">
                                <input
                                    name="title"
                                    defaultValue={lesson.title}
                                    className="flex h-9 w-full rounded-md border border-input bg-background/50 px-3 py-1 text-sm shadow-sm"
                                />
                                <Button size="sm" type="submit">Save</Button>
                            </form>
                        </Card>

                        {/* Description */}
                        <Card className="mt-4 bg-card/20 border-white/5 p-4">
                            <div className="font-medium">Description</div>
                            <form action={async (formData) => {
                                'use server';
                                const description = formData.get('description') as string;
                                await updateLesson(lessonId, { description });
                            }} className="mt-2 flex flex-col gap-2">
                                <textarea
                                    name="description"
                                    defaultValue={lesson.description || ''}
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm"
                                    placeholder="About this lesson..."
                                />
                                <Button size="sm" type="submit" className="self-end">Save</Button>
                            </form>
                        </Card>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <div className="flex items-center gap-x-2">
                            <Video className="h-5 w-5 bg-blue-500/10 text-blue-500 rounded-md p-0.5" />
                            <h2 className="text-xl">
                                Video Asset
                            </h2>
                        </div>
                        <VideoForm
                            lessonId={lessonId}
                            moduleId={lesson.moduleId}
                            initialData={lesson}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
