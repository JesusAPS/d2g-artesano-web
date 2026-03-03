import { prisma } from '@/shared/lib/prisma';
import { Button } from '@/shared/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/shared/ui/table';
import { Badge } from '@/shared/ui/badge';
import { toggleCourseStatus } from '@/features/admin/actions/courses';
import { ExternalLink, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

export default async function AdminCoursesPage() {
    const courses = await prisma.course.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            instructor: true,
            _count: {
                select: {
                    modules: true,
                    enrollments: true
                }
            }
        }
    });

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Course Management</h1>

            <div className="rounded-md border border-white/10 bg-card/30">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-white/5 border-white/10">
                            <TableHead>Course</TableHead>
                            <TableHead>Instructor</TableHead>
                            <TableHead>Stats</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {courses.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                    No courses found.
                                </TableCell>
                            </TableRow>
                        )}
                        {courses.map((course) => (
                            <TableRow key={course.id} className="hover:bg-white/5 border-white/10">
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-medium">{course.title}</span>
                                        <span className="text-xs text-muted-foreground truncate max-w-[200px]">
                                            {course.id}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-sm">{course.instructor.name}</span>
                                        <span className="text-xs text-muted-foreground">{course.instructor.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2 text-xs text-muted-foreground">
                                        <span>{course._count.modules} Modules</span>
                                        <span>•</span>
                                        <span>{course._count.enrollments} Students</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    ${course.price}
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant="outline"
                                        className={course.isPublished ? 'border-green-500 text-green-500' : 'border-yellow-500 text-yellow-500'}
                                    >
                                        {course.isPublished ? 'Published' : 'Draft'}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link href={`/courses/${course.id}`} target="_blank">
                                            <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                                                <ExternalLink className="h-4 w-4" />
                                            </Button>
                                        </Link>

                                        <form action={async () => {
                                            'use server';
                                            await toggleCourseStatus(course.id, !course.isPublished);
                                        }}>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className={`h-7 w-7 p-0 ${course.isPublished ? 'text-yellow-500 hover:text-yellow-400' : 'text-green-500 hover:text-green-400'}`}
                                                title={course.isPublished ? "Unpublish" : "Publish"}
                                            >
                                                {course.isPublished ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </Button>
                                        </form>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
