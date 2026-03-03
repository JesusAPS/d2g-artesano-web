import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Course } from '@prisma/client';
import Link from 'next/link';

interface CourseListProps {
    courses: Course[];
    label?: string;
    variant?: 'default' | 'primary';
}

export function CourseList({ courses, label = "View Course / Ver Curso", variant = 'default' }: CourseListProps) {
    if (courses.length === 0) {
        return (
            <div className="text-center py-10 opacity-70 col-span-full">
                <p>No courses available at the moment. / No hay cursos disponibles por el momento.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
                <Card key={course.id} className="flex flex-col h-full border-white/5 bg-white/5 hover:bg-white/10 hover:border-primary/30 transition-all duration-300 group">
                    <CardHeader>
                        <div className="mb-2 w-full h-32 bg-black/20 rounded-md flex items-center justify-center text-4xl overflow-hidden relative">
                            {/* Fallback pattern if no image */}
                            {course.imageUrl ? (
                                <img
                                    src={course.imageUrl}
                                    alt={course.title}
                                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                                />
                            ) : (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 group-hover:scale-110 transition-transform duration-500" />
                                    📚
                                </>
                            )}
                        </div>
                        <CardTitle className="line-clamp-1 text-lg">{course.title}</CardTitle>
                        <CardDescription className="line-clamp-2 text-xs">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                {course.level || 'Beginner'}
                            </span>
                            <span>•</span>
                            <span>{course.price === 0 ? 'Free / Gratis' : `$${course.price}`}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Link href={`/courses/${course.id}`} className="w-full">
                            <Button className="w-full" variant={variant === 'primary' ? 'default' : 'outline'}>
                                {label}
                            </Button>
                        </Link>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
