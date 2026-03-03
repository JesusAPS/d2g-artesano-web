'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createModule(courseId: string, title: string) {
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    const course = await prisma.course.findUnique({
        where: { id: courseId, instructor: { email: session.user.email } }
    });

    if (!course) throw new Error('Unauthorized');

    const lastModule = await prisma.module.findFirst({
        where: { courseId: courseId },
        orderBy: { order: 'desc' },
    });

    const newOrder = lastModule ? lastModule.order + 1 : 1;

    await prisma.module.create({
        data: {
            title,
            courseId,
            order: newOrder,
        },
    });

    revalidatePath(`/teacher/courses/${courseId}`);
}

export async function deleteModule(moduleId: string, courseId: string) {
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    // Check ownership via course
    const moduleToDelete = await prisma.module.findUnique({
        where: { id: moduleId },
        include: { course: true }
    });

    // Verify instructor owns the course this module belongs to
    // Simple verification: module exists AND course instructor email matches session
    if (!moduleToDelete) throw new Error("Not found");

    const isOwner = await prisma.course.findUnique({
        where: {
            id: moduleToDelete.courseId,
            instructor: { email: session.user.email }
        }
    });

    if (!isOwner) throw new Error("Unauthorized");

    await prisma.module.delete({
        where: { id: moduleId }
    });

    revalidatePath(`/teacher/courses/${courseId}`);
}
