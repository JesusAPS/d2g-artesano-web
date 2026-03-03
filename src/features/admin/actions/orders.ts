'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { Role, OrderStatus } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function approveOrder(orderId: string) {
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    const admin = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!admin || admin.role !== Role.ADMIN) throw new Error('Unauthorized');

    const order = await prisma.order.findUnique({
        where: { id: orderId }
    });

    if (!order || order.status !== OrderStatus.PENDING) throw new Error('Invalid order');

    // Enroll user
    await prisma.enrollment.create({
        data: {
            userId: order.userId,
            courseId: order.courseId
        }
    });

    // Update order
    await prisma.order.update({
        where: { id: orderId },
        data: { status: OrderStatus.APPROVED }
    });

    revalidatePath('/admin/orders');
}

export async function rejectOrder(orderId: string) {
    const session = await auth();
    if (!session?.user?.email) throw new Error('Unauthorized');

    const admin = await prisma.user.findUnique({
        where: { email: session.user.email },
    });

    if (!admin || admin.role !== Role.ADMIN) throw new Error('Unauthorized');

    await prisma.order.update({
        where: { id: orderId },
        data: { status: OrderStatus.REJECTED }
    });

    revalidatePath('/admin/orders');
}
