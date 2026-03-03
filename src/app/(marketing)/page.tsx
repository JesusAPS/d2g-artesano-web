import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { prisma } from '@/shared/lib/prisma';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Suspense } from 'react';

// Separated component for data fetching
async function FeaturedCourses() {
    const featuredCourses = await prisma.course.findMany({
        where: { isPublished: true },
        take: 3,
        orderBy: { createdAt: 'desc' },
        include: { instructor: true }
    });

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.length === 0 && (
                <div className="col-span-full text-center py-10 opacity-50">
                    Más cursos próximamente...
                </div>
            )}

            {featuredCourses.map((course) => (
                <div key={course.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/30 hover:bg-card/50 hover:border-primary/30 transition-all duration-300">
                    <div className="aspect-video bg-black/40 relative">
                        {/* Placeholder for Course Image */}
                        <div className="absolute inset-0 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-500">
                            📚
                        </div>
                        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-medium text-white border border-white/10">
                            {course.level}
                        </div>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <h3 className="font-bold text-xl line-clamp-1 group-hover:text-primary transition-colors">
                                {course.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                                {course.description}
                            </p>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                                    {course.instructor.name?.[0]}
                                </div>
                                {course.instructor.name}
                            </div>
                            <div className="font-bold text-primary">
                                {course.price === 0 ? "Gratis" : `$${course.price}`}
                            </div>
                        </div>
                    </div>
                    <Link href={`/courses/${course.id}`} className="absolute inset-0 z-10">
                        <span className="sr-only">Ver Curso</span>
                    </Link>
                </div>
            ))}
        </div>
    );
}

// Skeleton loader
function FeaturedCoursesSkeleton() {
    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-card/30 animate-pulse h-[350px]">
                    <div className="aspect-video bg-white/5 rounded-t-2xl"></div>
                    <div className="p-6 space-y-4">
                        <div className="h-6 bg-white/10 rounded w-3/4"></div>
                        <div className="space-y-2">
                            <div className="h-4 bg-white/10 rounded w-full"></div>
                            <div className="h-4 bg-white/10 rounded w-5/6"></div>
                        </div>
                        <div className="pt-4 flex justify-between space-x-2">
                            <div className="h-4 bg-white/10 rounded w-1/3"></div>
                            <div className="h-4 bg-white/10 rounded w-1/4"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-background">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,50,255,0.3),rgba(255,255,255,0))]" />
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                </div>

                <div className="container relative z-10 px-4 md:px-6">
                    <div className="flex flex-col items-center space-y-8 text-center">
                        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-primary shadow-inner backdrop-blur-sm">
                            <Sparkles className="mr-2 h-3.5 w-3.5" />
                            <span>V2 Beta está en vivo</span>
                        </div>

                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none max-w-4xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                            Domina las Artes del <br className="hidden md:block" />
                            <span className="text-primary italic">Universo Cósmico</span>
                        </h1>

                        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl leading-relaxed">
                            Únete a una comunidad de buscadores y maestros. Descubre la sabiduría ancestral, aprende de mentores expertos y desbloquea tu verdadero potencial a través de las estrellas.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link href="/register">
                                <Button size="lg" className="h-12 px-8 text-lg rounded-full shadow-lg shadow-primary/25 group">
                                    Comienza Tu Viaje
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link href="/search">
                                <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full border-white/10 hover:bg-white/5">
                                    Ver Todos los Cursos
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="py-20 bg-black/20 relative">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center gap-4 text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">
                            Viajes Destacados
                        </h2>
                        <p className="text-muted-foreground max-w-[600px]">
                            Cursos seleccionados para comenzar tu transformación hoy.
                        </p>
                    </div>

                    <Suspense fallback={<FeaturedCoursesSkeleton />}>
                        <FeaturedCourses />
                    </Suspense>

                    <div className="mt-12 text-center">
                        <Link href="/search">
                            <Button variant="link" className="text-muted-foreground hover:text-primary">
                                Explorar todos los cursos →
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
