import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { ProfileCard } from '@/features/dashboard/components/profile-card';
import { CourseList } from '@/features/dashboard/components/course-list';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
    // 1. Obtener la sesión actual de NextAuth (Lado del servidor)
    const session = await auth();

    if (!session?.user?.email) {
        redirect('/login');
    }

    // 2. Consultar la base de datos para obtener los datos extendidos del usuario
    // (Incluyendo su signo zodiacal para mostrar el icono temático)
    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { zodiacSign: true },
    });

    if (!user) {
        redirect('/login');
    }

    // Redirección basada en rol
    if (user.role === 'ADMIN') {
        redirect('/admin');
    }

    if (user.role === 'INSTRUCTOR') {
        redirect('/teacher');
    }

    // 3. Área exclusiva para Estudiantes
    // Obtener los cursos en los que este usuario está inscrito
    const enrollments = await prisma.enrollment.findMany({
        where: { userId: user.id },
        include: { course: true },
        orderBy: { createdAt: 'desc' }
    });

    // 4. Obtener cursos públicos disponibles para la sección de "Explorar"
    const allCourses = await prisma.course.findMany({
        where: { isPublished: true },
        orderBy: { createdAt: 'desc' },
    });

    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Dashboard
                </h1>
                <p className="text-muted-foreground mt-2">
                    Bienvenido de nuevo a tu viaje espiritual, {user.name}.
                </p>
            </section>

            <div className="grid gap-6 md:grid-cols-12">
                {/* Panel Izquierdo: Tarjeta de Perfil con el Signo Zodiacal */}
                <div className="md:col-span-4 lg:col-span-3">
                    <ProfileCard user={user} />
                </div>

                {/* Main Content Area */}
                <div className="md:col-span-8 lg:col-span-9 space-y-10">

                    {/* My Learning Section */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold border-b border-white/10 pb-2 flex items-center gap-2">
                            <span className="text-primary">✨</span> Mi Aprendizaje
                        </h2>
                        {enrollments.length > 0 ? (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {enrollments.map((enrollment) => (
                                    <CourseList
                                        key={enrollment.id}
                                        courses={[enrollment.course]}
                                        label="Continuar"
                                        variant="primary"
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="p-8 border border-dashed border-white/10 rounded-lg text-center bg-white/5">
                                <p className="text-muted-foreground mb-4">No te has inscrito en ningún curso todavía.</p>
                            </div>
                        )}
                    </div>

                    {/* Explore Section */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold border-b border-white/10 pb-2 flex items-center gap-2">
                            <span className="text-primary">🔭</span> Explorar
                        </h2>
                        <CourseList
                            courses={allCourses}
                            label="Ver Detalles"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
