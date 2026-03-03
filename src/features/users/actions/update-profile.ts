'use server';

import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getZodiacSign, calculateAge } from '@/shared/lib/zodiac';
import { Prisma } from '@prisma/client';

export async function updateProfile(formData: FormData) {
    const session = await auth();

    if (!session?.user?.email) {
        throw new Error('Unauthorized');
    }

    const name = formData.get('name') as string;
    const bio = formData.get('bio') as string;
    const dateOfBirthStr = formData.get('dateOfBirth') as string;
    const image = formData.get('image') as string; // Get image from formData

    const updateData: Prisma.UserUpdateInput = {
        name,
        bio,
        image: image || undefined // Only update if provided
    };

    if (dateOfBirthStr) {
        const dateOfBirth = new Date(dateOfBirthStr);
        const age = calculateAge(dateOfBirth);

        // Only allow users > 18 in theory, but here we just update
        updateData.dateOfBirth = dateOfBirth;

        const zodiac = getZodiacSign(dateOfBirth);

        // Find zodiac ID
        const zodiacRecord = await prisma.zodiacSign.findFirst({
            where: { name: zodiac }
        });

        if (zodiacRecord) {
            updateData.zodiacSign = {
                connect: { id: zodiacRecord.id }
            }
        }
    }

    await prisma.user.update({
        where: { email: session.user.email },
        data: updateData
    });

    revalidatePath('/dashboard');
    revalidatePath('/settings');
}
