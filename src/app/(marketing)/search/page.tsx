import { prisma } from '@/shared/lib/prisma';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ title?: string; level?: string }>;
}) {
    const { title, level } = await searchParams;

    const courses = await prisma.course.findMany({
        where: {
            isPublished: true,
            title: {
                contains: title || '',
                mode: 'insensitive',
            }
        },
        include: {
            instructor: true
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return (
        <div className="container py-12 space-y-8">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold">Explore Content / Explorar Contenido</h1>
                <p className="text-muted-foreground">Find the perfect course for your journey.</p>

                {/* Search Bar Placeholder */}
                <div className="max-w-md relative">
                    <form className="flex gap-2">
                        <input
                            name="title"
                            className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Search courses..."
                            defaultValue={title}
                        />
                        <Button type="submit">Search</Button>
                    </form>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {courses.length === 0 && (
                    <div className="col-span-full text-center py-20 opacity-50">
                        No courses found matching your criteria.
                    </div>
                )}

                {courses.map((course) => (
                    <Link key={course.id} href={`/courses/${course.id}`} className="group">
                        <Card className="h-full bg-card/40 border-white/5 overflow-hidden hover:border-primary/50 transition-colors">
                            <div className="aspect-video bg-black/40 relative">
                                <div className="absolute inset-0 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500">
                                    📚
                                </div>
                                <div className="absolute top-2 right-2">
                                    <Badge variant="secondary" className="bg-black/60 backdrop-blur">{course.level}</Badge>
                                </div>
                            </div>
                            <CardHeader className="p-4">
                                <CardTitle className="line-clamp-1">{course.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>

                                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                                        {course.instructor.name?.[0]}
                                    </div>
                                    {course.instructor.name}
                                </div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0 flex justify-between items-center">
                                <span className="font-bold text-lg text-primary">
                                    {course.price === 0 ? "Free" : `$${course.price}`}
                                </span>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
