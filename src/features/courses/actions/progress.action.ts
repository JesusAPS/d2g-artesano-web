'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function toggleLessonProgress(lessonId: string, isCompleted: boolean) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user) {
        throw new Error('User not found');
    }

    // Update or create progress
    await prisma.progress.upsert({
        where: {
            userId_lessonId: {
                userId: user.id,
                lessonId: lessonId,
            },
        },
        update: {
            completed: isCompleted,
            completedAt: isCompleted ? new Date() : null,
        },
        create: {
            userId: user.id,
            lessonId: lessonId,
            completed: isCompleted,
            completedAt: isCompleted ? new Date() : null,
        },
    });

    revalidatePath('/courses');
}
