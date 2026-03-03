'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { Role } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function updateUserRole(userId: string, newRole: Role) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized');
    }

    // Double check admin privileges
    const currentUser = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!currentUser || currentUser.role !== Role.ADMIN) {
        throw new Error('Unauthorized');
    }

    await prisma.user.update({
        where: { id: userId },
        data: { role: newRole },
    });

    revalidatePath('/admin/users');
}
