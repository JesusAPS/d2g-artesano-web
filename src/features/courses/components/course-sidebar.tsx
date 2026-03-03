"use client";

import { cn } from "@/shared/lib/utils";
import { Chapter, Course, Lesson, Module, Progress } from "@prisma/client";
import { CheckCircle, Lock, PlayCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Utility type for the nested structure we need
interface CourseWithContent extends Course {
    modules: (Module & {
        lessons: (Lesson & {
            progress: Progress[];
        })[];
    })[];
}

interface CourseSidebarProps {
    course: CourseWithContent;
    studentId: string;
}

export const CourseSidebar = ({ course, studentId }: CourseSidebarProps) => {
    const pathname = usePathname();

    return (
        <div className="h-full border-r border-white/10 flex flex-col bg-card/10 overflow-y-auto">
            <div className="p-6 border-b border-white/10">
                <h1 className="font-semibold text-lg line-clamp-2">
                    {course.title}
                </h1>
                {/* Progress bar could go here */}
            </div>

            <div className="flex-1 overflow-y-auto py-2">
                {course.modules.map((module) => (
                    <div key={module.id} className="mb-4">
                        <div className="px-6 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
                            Module {module.order}: {module.title}
                        </div>
                        <div className="flex flex-col">
                            {module.lessons.map((lesson) => {
                                const isCompleted = lesson.progress?.some(p => p.userId === studentId && p.completed);
                                const isLocked = !lesson.isFree && !isCompleted && false; // We can add complex locking logic later
                                // Simple active check
                                const isActive = pathname?.includes(lesson.id);

                                return (
                                    <Link
                                        key={lesson.id}
                                        href={`/courses/${course.id}/lessons/${lesson.id}`}
                                        className={cn(
                                            "flex items-center gap-x-3 px-6 py-3 text-sm font-medium transition-all hover:bg-white/5",
                                            isActive && "bg-primary/10 text-primary border-r-2 border-primary",
                                            isCompleted && "text-muted-foreground"
                                        )}
                                    >
                                        <div className="flex items-center gap-x-3 w-full">
                                            {isCompleted ? (
                                                <CheckCircle className={cn(
                                                    "text-green-500",
                                                    isActive ? "h-5 w-5" : "h-4 w-4"
                                                )} />
                                            ) : (
                                                <PlayCircle className={cn(
                                                    "text-slate-500",
                                                    isActive ? "h-5 w-5 text-primary" : "h-4 w-4"
                                                )} />
                                            )}
                                            <span className={cn(
                                                "line-clamp-1",
                                                isActive && "font-semibold"
                                            )}>
                                                {lesson.title}
                                            </span>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
