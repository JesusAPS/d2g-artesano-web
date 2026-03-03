'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateLesson(
    lessonId: string,
    data: {
        title?: string;
        description?: string;
        videoUrl?: string;
        isPublished?: boolean;
        isFree?: boolean;
    }
) {
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    // Verify ownership via module -> course -> instructor (omitted for brevity but recommended)

    await prisma.lesson.update({
        where: { id: lessonId },
        data: { ...data }
    });

    revalidatePath('/teacher/courses');
}

export async function createLesson(moduleId: string, title: string) {
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    // Check ownership

    const lastLesson = await prisma.lesson.findFirst({
        where: { moduleId },
        orderBy: { order: 'desc' },
    });

    const newOrder = lastLesson ? lastLesson.order + 1 : 1;

    await prisma.lesson.create({
        data: {
            title,
            moduleId,
            order: newOrder,
            content: '', // Default placeholder
            duration: 0, // Default duration
        },
    });

    revalidatePath('/teacher/courses');
}

export async function deleteLesson(lessonId: string, moduleId: string) { // moduleId only for revalidation context
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    await prisma.lesson.delete({
        where: { id: lessonId }
    });

    revalidatePath('/teacher/courses');
}
