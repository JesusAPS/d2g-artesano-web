import { z } from 'zod';
import { calculateAge } from '@/shared/lib/zodiac';

export const RegisterSchema = z.object({
    name: z.string().min(1, 'Name is required / El nombre es requerido'),
    email: z.string().email('Invalid email / Email inválido'),
    password: z
        .string()
        .min(6, 'Password must be at least 6 characters / La contraseña debe tener al menos 6 caracteres'),
    dateOfBirth: z.string().refine((date: string) => {
        const age = calculateAge(new Date(date));
        return age >= 18;
    }, 'You must be 18 years or older / Debes tener 18 años o más'),
});
