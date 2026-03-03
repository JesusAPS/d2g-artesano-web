'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateCourse(
    courseId: string,
    data: {
        title?: string;
        description?: string;
        price?: number;
        categoryId?: string;
        isPublished?: boolean;
        imageUrl?: string;
    }
) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized');
    }

    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: { instructor: true }
    });

    if (!course || course.instructor.email !== session.user.email) {
        throw new Error('Unauthorized');
    }

    // Validate publish requirements
    if (data.isPublished && !course.isPublished) {
        const hasModules = await prisma.module.count({ where: { courseId } });
        if (!course.title || !course.description || !course.price || !hasModules) {
            throw new Error("Missing required fields");
        }
    }

    await prisma.course.update({
        where: { id: courseId },
        data: {
            ...data,
        }
    });

    revalidatePath(`/teacher/courses/${courseId}`);
    revalidatePath(`/teacher/courses`);
}
