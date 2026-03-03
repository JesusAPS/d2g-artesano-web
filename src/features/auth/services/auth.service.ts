import { prisma } from '@/shared/lib/prisma';
import bcrypt from 'bcryptjs';
import { User, Role } from '@prisma/client';
import { getZodiacSign } from '@/shared/lib/zodiac';

export async function getUser(email: string): Promise<User | null> {
    try {
        // Busca al usuario en la base de datos de Prisma
        const user = await prisma.user.findUnique({ where: { email } });
        return user;
    } catch (error) {
        console.error('Failed to fetch user:', error);
        throw new Error('Failed to fetch user.');
    }
}

// Verifica el email y la contraseña durante el proceso de Login (Credentials Provider)
export async function verifyCredentials(email: string, password: string): Promise<User | null> {
    const user = await getUser(email);
    if (!user) return null;

    // Verificar contraseña
    const passwordsMatch = await bcrypt.compare(password, user.password || '');
    if (passwordsMatch) return user;

    return null;
}

// Función principal para registrar nuevos estudiantes desde el formulario de registro
export async function registerStudent(data: { name: string; email: string; password: string; dateOfBirth: Date }) {
    const { name, email, password, dateOfBirth } = data;

    // Verificar si el usuario existe
    const existingUser = await getUser(email);
    if (existingUser) {
        throw new Error('User already exists / El usuario ya existe');
    }

    // 2. Hashear la contraseña con bcrypt por seguridad antes de guardarla
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Calcular astronómicamente el Signo Zodiacal usando la fecha de nacimiento
    const signName = getZodiacSign(dateOfBirth);
    const zodiacSign = await prisma.zodiacSign.findUnique({
        where: { name: signName }
    });

    // 4. Crear el usuario final en la base de datos
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            dateOfBirth,
            role: Role.USER,
            zodiacSignId: zodiacSign?.id,
        },
    });

    return user;
}
