import { PrismaClient } from '@prisma/client'

// Guardar instancia en el objeto global de NodeJS para evitar crear nuevas en hot-reload
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

// Crear o reutilizar la instancia de PrismaClient (Patrón Singleton)
export const prisma = globalForPrisma.prisma || new PrismaClient()

// Solo en desarrollo: guardar la instancia recien creada al objeto global
// En producción, esto no se ejecuta, manteniendo un ciclo de vida limpio.
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
