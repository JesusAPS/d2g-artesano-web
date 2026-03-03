'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function enrollInCourse(courseId: string) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized / No autorizado');
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!user) {
        throw new Error('User not found / Usuario no encontrado');
    }

    // Check if already enrolled
    const existingEnrollment = await prisma.enrollment.findUnique({
        where: {
            userId_courseId: {
                userId: user.id,
                courseId: courseId,
            },
        },
    });

    if (existingEnrollment) {
        return { message: 'Already enrolled / Ya inscrito' };
    }

    // Create enrollment
    try {
        await prisma.enrollment.create({
            data: {
                userId: user.id,
                courseId: courseId,
            },
        });

        revalidatePath(`/courses/${courseId}`);
        revalidatePath('/dashboard');

        return { success: true };
    } catch (error) {
        console.error("Enrollment error:", error);
        return { error: "Failed to enroll / Error al inscribirse" };
    }
}
