'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { Role } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function toggleCourseStatus(courseId: string, isPublished: boolean) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user || user.role !== Role.ADMIN) {
        throw new Error('Unauthorized');
    }

    await prisma.course.update({
        where: { id: courseId },
        data: { isPublished },
    });

    revalidatePath('/admin/courses');
    revalidatePath('/courses'); // Public catalog
}
