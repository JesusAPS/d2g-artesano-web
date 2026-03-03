'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createCourse(title: string) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user || (user.role !== 'INSTRUCTOR' && user.role !== 'ADMIN')) {
        throw new Error('Unauthorized');
    }

    try {
        const course = await prisma.course.create({
            data: {
                title,
                instructorId: user.id,
                description: '',
                price: 0,
            },
        });

        revalidatePath('/teacher/courses');
    } catch (error) {
        console.error("Create Course Error:", error);
        throw new Error("Failed to create course / Error al crear curso");
    }

    // Redirect outside try-catch to avoid catching the NEXT_REDIRECT error
    const course = await prisma.course.findFirst({ where: { title, instructorId: user.id }, orderBy: { createdAt: 'desc' } });
    if (course) {
        redirect(`/teacher/courses/${course.id}`);
    }
}
