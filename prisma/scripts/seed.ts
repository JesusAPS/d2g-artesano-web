// Import PrismaClient
// Importar PrismaClient
import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

// Create an instance of PrismaClient
// Crear una instancia de PrismaClient
const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting Professional Seed...')
    console.log('🌱 Iniciando Seed Profesional...')

    // 2. Create Zodiac Signs
    // 2. Crear Signos Zodiacales
    const signsData = [
        { name: 'Aries', element: 'Fuego', planet: 'Marte', strength: 'Valentía', description: 'El pionero.' },
        { name: 'Tauro', element: 'Tierra', planet: 'Venus', strength: 'Perseverancia', description: 'El constructor.' },
        { name: 'Géminis', element: 'Aire', planet: 'Mercurio', strength: 'Adaptabilidad', description: 'El comunicador.' },
        { name: 'Cáncer', element: 'Agua', planet: 'Luna', strength: 'Intuición', description: 'El cuidador.' },
        { name: 'Leo', element: 'Fuego', planet: 'Sol', strength: 'Creatividad', description: 'El líder.' },
        { name: 'Virgo', element: 'Tierra', planet: 'Mercurio', strength: 'Análisis', description: 'El perfeccionista.' },
        { name: 'Libra', element: 'Aire', planet: 'Venus', strength: 'Diplomacia', description: 'El mediador.' },
        { name: 'Escorpio', element: 'Agua', planet: 'Plutón', strength: 'Transformación', description: 'El alquimista.' },
        { name: 'Sagitario', element: 'Fuego', planet: 'Júpiter', strength: 'Optimismo', description: 'El explorador.' },
        { name: 'Capricornio', element: 'Tierra', planet: 'Saturno', strength: 'Disciplina', description: 'El estratega.' },
        { name: 'Acuario', element: 'Aire', planet: 'Urano', strength: 'Innovación', description: 'El visionario.' },
        { name: 'Piscis', element: 'Agua', planet: 'Neptuno', strength: 'Empatía', description: 'El místico.' }
    ]

    for (const sign of signsData) {
        await prisma.zodiacSign.upsert({
            where: { name: sign.name },
            update: {},
            create: sign
        })
    }
    console.log('✅ Zodiac Signs ready.')
    console.log('✅ Signos Zodiacales listos.')

    // 3. Create Users
    // 3. Crear Usuarios
    console.log('🗑️ Clearing existing data...')
    // Delete in order to avoid foreign key constraints
    await prisma.progress.deleteMany({})
    await prisma.enrollment.deleteMany({})
    await prisma.order.deleteMany({})
    await prisma.lesson.deleteMany({})
    await prisma.module.deleteMany({})
    await prisma.course.deleteMany({})
    await prisma.user.deleteMany({})

    const adminPass = await hash('admin123', 12)
    const admin = await prisma.user.create({
        data: { email: 'admin@d2g.com', name: 'Admin D2G', password: adminPass, role: 'ADMIN' }
    })

    const instPass = await hash('inst123', 12)
    const instructor = await prisma.user.create({
        data: { email: 'maestro@d2g.com', name: 'Maestro Zen', password: instPass, role: 'INSTRUCTOR', bio: 'Experto en astrología.' }
    })

    const studentPass = await hash('user123', 12)
    const student = await prisma.user.create({
        data: { email: 'estudiante@d2g.com', name: 'Estudiante Estrella', password: studentPass, role: 'USER' }
    })
    console.log('✅ Users ready (Admin, Instructor, Student).')
    console.log('✅ Usuarios listos (Admin, Instructor, Estudiante).')

    // 4. Create Course with Modules and Lessons
    // 4. Crear Curso con Módulos y Lecciones
    // Check if we already have a course with that title
    // Verificamos si ya existe un curso con ese título
    const existingCourse = await prisma.course.findFirst({
        where: { title: 'Astrología Espiritual Nivel 1' }
    })

    if (!existingCourse) {
        await prisma.course.create({
            data: {
                title: 'Astrología Espiritual Nivel 1',
                description: 'Una guía profunda para conectar con tu esencia cósmica.',
                price: 49.99,
                level: 'BEGINNER',
                isPublished: true,
                instructorId: instructor.id,
                modules: {
                    create: [
                        {
                            title: 'Módulo 1: Los Elementos',
                            order: 1,
                            lessons: {
                                create: [
                                    { title: 'Introducción', content: 'Bienvenido al curso...', duration: 10, order: 1, isFree: true },
                                    { title: 'El Fuego', content: 'La energía de la acción...', duration: 20, order: 2, isFree: false }
                                ]
                            }
                        }
                    ]
                }
            }
        })
        console.log('✅ Example course created.')
        console.log('✅ Curso de ejemplo creado.')
    } else {
        console.log('ℹ️ The example course already exists. Creation skipped.')
        console.log('ℹ️ El curso de ejemplo ya existe. Se omite creación.')
    }

    console.log('🌱 Seed Finished.')
    console.log('🌱 Seed Finalizado.')
}

main()
    .catch((e) => { console.error(e); process.exit(1) })
    .finally(async () => { await prisma.$disconnect() })