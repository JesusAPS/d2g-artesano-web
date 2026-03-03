'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { PaymentMethod, OrderStatus } from '@prisma/client';

export async function reportPayment(formData: FormData) {
    const session = await auth();
    if (!session?.user?.email || !session.user.id) throw new Error('Unauthorized');

    const courseId = formData.get('courseId') as string;
    const method = formData.get('method') as string;
    const reference = formData.get('reference') as string;
    const amount = parseFloat(formData.get('amount') as string);

    // In a real app, upload image to S3/Cloudinary and get URL.
    // Here we just simulate storing the reference string as proof.
    const proofUrl = reference;

    // Mapped method string to Enum
    let paymentMethod: PaymentMethod = PaymentMethod.OTHER;
    if (method === 'ZINLI') paymentMethod = PaymentMethod.ZINLI;
    if (method === 'PAGO_MOVIL') paymentMethod = PaymentMethod.PAGO_MOVIL;
    if (method === 'BINANCE') paymentMethod = PaymentMethod.BINANCE;
    if (method === 'ZELLE') paymentMethod = PaymentMethod.ZELLE;

    await prisma.order.create({
        data: {
            userId: session.user.id,
            courseId,
            amount,
            status: OrderStatus.PENDING,
            paymentMethod,
            proofUrl,
        }
    });

    redirect('/dashboard?payment_reported=true');
}
