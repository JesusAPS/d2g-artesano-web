import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { LessonSidebar } from '@/features/courses/components/lesson-sidebar';

export default async function LessonLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ courseId: string }>;
}) {
    const { courseId } = await params;
    const session = await auth();

    if (!session?.user?.email) return redirect('/login');

    const userInfo = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!userInfo) return redirect('/login');

    // Fetch Full Course Tree + User Progress
    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
            modules: {
                orderBy: { order: 'asc' },
                include: {
                    lessons: {
                        orderBy: { order: 'asc' },
                        include: {
                            progress: {
                                where: { userId: userInfo.id }
                            }
                        }
                    }
                }
            }
        }
    });

    if (!course) return redirect('/dashboard');

    return (
        <div className="flex h-[calc(100vh-4rem)]"> {/* Adjust height based on navbar */}
            <LessonSidebar course={course} />

            {/* Main Lesson Content */}
            <main className="flex-1 overflow-y-auto bg-background/50 relative">
                {children}
            </main>
        </div>
    );
}
