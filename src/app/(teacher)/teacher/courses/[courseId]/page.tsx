import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/card';
import Link from 'next/link';
import { Pencil } from 'lucide-react';
import { createModule, deleteModule } from '@/features/teacher/actions/modules';
import { createLesson, deleteLesson } from '@/features/teacher/actions/lessons';
import { updateCourse } from '@/features/teacher/actions/update-course';
import { ImageForm } from '@/features/teacher/components/image-form';
import { TitleForm } from '@/features/teacher/components/title-form';
import { DescriptionForm } from '@/features/teacher/components/description-form';
import { PriceForm } from '@/features/teacher/components/price-form';

export default async function CourseSetupPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = await params;
    const session = await auth();

    if (!session?.user?.email) redirect('/login');

    const course = await prisma.course.findUnique({
        where: {
            id: courseId,
            instructor: { email: session.user.email }
        },
        include: {
            modules: {
                orderBy: { order: 'asc' },
                include: {
                    lessons: {
                        orderBy: { order: 'asc' }
                    }
                }
            }
        }
    });

    if (!course) redirect('/teacher/courses');

    const requiredFields = [
        course.title,
        course.description,
        course.price !== undefined,
        course.modules.length > 0
    ];

    // Simple completion check
    const totalFields = requiredFields.length;
    const completedFields = requiredFields.filter(Boolean).length;
    const completionText = `(${completedFields}/${totalFields})`;

    return (
        <div className="p-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-y-2">
                    <h1 className="text-2xl font-bold">
                        Course Setup / Configuración del Curso
                    </h1>
                    <span className="text-sm text-muted-foreground">
                        Complete all fields {completionText}
                    </span>
                </div>
                {/* Publish Button */}
                <form action={async () => {
                    'use server';
                    await updateCourse(courseId, { isPublished: !course.isPublished });
                }}>
                    <Button
                        disabled={completedFields < totalFields}
                        variant={course.isPublished ? "outline" : "default"}
                        className={course.isPublished ? "border-green-500 text-green-500 hover:bg-green-500/10" : "bg-primary text-primary-foreground"}
                    >
                        {course.isPublished ? "Published / Publicado" : "Publish / Publicar"}
                    </Button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
                <div>
                    <div className="flex items-center gap-x-2">
                        <h2 className="text-xl font-semibold">
                            Customize your course
                        </h2>
                    </div>

                    {/* Title Form */}
                    <TitleForm
                        initialData={course}
                        courseId={course.id}
                    />

                    <ImageForm
                        courseId={course.id}
                        initialData={course}
                    />

                    {/* Description Form */}
                    <DescriptionForm
                        initialData={course}
                        courseId={course.id}
                    />

                    {/* Price Form */}
                    <PriceForm
                        initialData={course}
                        courseId={course.id}
                    />
                </div>

                <div className="space-y-6">
                    <div>
                        <div className="flex items-center gap-x-2">
                            <h2 className="text-xl font-semibold">
                                Course Chapters / Capítulos
                            </h2>
                        </div>
                        <Card className="mt-4 bg-card/20 border-white/5 p-4">
                            <div className="font-medium flex justify-between items-center mb-4">
                                <span>Modules / Módulos</span>
                            </div>

                            {/* Create Module Form */}
                            <form action={async (formData) => {
                                'use server';
                                const title = formData.get('title') as string;
                                if (title) await createModule(courseId, title);
                            }} className="flex gap-2 mb-4">
                                <input
                                    name="title"
                                    placeholder="e.g. Introduction"
                                    className="flex h-9 w-full rounded-md border border-input bg-background/50 px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    required
                                />
                                <Button size="sm" type="submit">Add Module</Button>
                            </form>

                            <div className="space-y-4 mt-2">
                                {course.modules.length === 0 && <span className="italic text-sm text-muted-foreground">No chapters available</span>}
                                {course.modules.map(m => (
                                    <div key={m.id} className="p-3 border border-white/5 rounded-md bg-card/40">
                                        <div className="flex justify-between items-center mb-2">
                                            <div className="font-medium text-white">{m.title}</div>
                                            <div className="flex items-center gap-2">
                                                <form action={async () => {
                                                    'use server';
                                                    await deleteModule(m.id, courseId);
                                                }}>
                                                    <Button size="sm" variant="destructive" className="h-6 text-xs px-2">Delete</Button>
                                                </form>
                                            </div>
                                        </div>

                                        {/* Lessons List */}
                                        <div className="pl-4 space-y-1 border-l-2 border-white/10 ml-1 mb-3">
                                            {m.lessons.map(lesson => (
                                                <div key={lesson.id} className="text-sm flex justify-between items-center group py-1">
                                                    <span className="text-muted-foreground group-hover:text-white transition-colors">{lesson.title}</span>
                                                    <div className="flex items-center gap-1">
                                                        <Link href={`/teacher/courses/${courseId}/lessons/${lesson.id}`}>
                                                            <Button size="sm" variant="ghost" className="h-6 w-6 p-0 opacity-50 group-hover:opacity-100">
                                                                <Pencil className="h-3 w-3" />
                                                            </Button>
                                                        </Link>
                                                        <form action={async () => {
                                                            'use server';
                                                            await deleteLesson(lesson.id, courseId);
                                                        }}>
                                                            <Button type="submit" variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-50 group-hover:opacity-100 text-destructive hover:bg-destructive/10">
                                                                ×
                                                            </Button>
                                                        </form>
                                                    </div>
                                                </div>
                                            ))}
                                            {m.lessons.length === 0 && <div className="text-xs text-muted-foreground italic">No lessons</div>}
                                        </div>

                                        {/* Add Lesson Form */}
                                        <form action={async (formData) => {
                                            'use server';
                                            const title = formData.get('title') as string;
                                            if (title) await createLesson(m.id, title);
                                        }} className="flex gap-2 ml-4">
                                            <input
                                                name="title"
                                                placeholder="New Lesson Title..."
                                                className="flex h-7 w-full rounded-md border border-input bg-background/50 px-2 py-1 text-xs shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                                required
                                            />
                                            <Button size="sm" type="submit" variant="secondary" className="h-7 text-xs">Add Lesson</Button>
                                        </form>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
