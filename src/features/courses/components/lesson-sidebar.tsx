"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle, PlayCircle } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface LessonSidebarProps {
    course: {
        id: string;
        title: string;
        modules: {
            id: string;
            order: number;
            title: string;
            lessons: {
                id: string;
                title: string;
                progress: { completed: boolean }[];
            }[];
        }[];
    }
}

export const LessonSidebar = ({ course }: LessonSidebarProps) => {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex flex-col w-80 bg-card/20 border-r border-white/5 overflow-y-auto h-full">
            <div className="p-6 border-b border-white/5">
                <h2 className="font-bold text-lg line-clamp-1" title={course.title}>
                    {course.title}
                </h2>
                <Link href={`/courses/${course.id}`} className="text-xs text-muted-foreground hover:text-primary transition-colors">
                    ← Back to Course Info / Volver
                </Link>
            </div>

            <div className="flex-1 py-4">
                {course.modules.map((module) => (
                    <div key={module.id} className="mb-6">
                        <h3 className="px-6 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Mod {module.order}: {module.title}
                        </h3>
                        <div className="space-y-0.5">
                            {module.lessons.map((lesson) => {
                                const isCompleted = lesson.progress.length > 0 && lesson.progress[0].completed;
                                const lessonUrl = `/courses/${course.id}/lessons/${lesson.id}`;
                                const isActive = pathname === lessonUrl;

                                return (
                                    <Link
                                        key={lesson.id}
                                        href={lessonUrl}
                                        className={cn(
                                            "flex items-center gap-3 px-6 py-3 text-sm transition-colors border-l-2",
                                            isActive
                                                ? "bg-primary/10 border-primary text-primary font-medium"
                                                : "border-transparent hover:bg-white/5 text-muted-foreground hover:text-white"
                                        )}
                                    >
                                        {isCompleted ? (
                                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                                        ) : (
                                            <PlayCircle className={cn(
                                                "w-4 h-4 shrink-0",
                                                isActive ? "text-primary" : "opacity-50"
                                            )} />
                                        )}
                                        <span className="line-clamp-1">{lesson.title}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    );
}
