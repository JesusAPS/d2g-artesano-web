'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Pencil } from 'lucide-react';
import { updateCourse } from '@/features/teacher/actions/update-course';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface TitleFormProps {
    initialData: {
        title: string;
    };
    courseId: string;
}

export const TitleForm = ({
    initialData,
    courseId
}: TitleFormProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(initialData.title);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const toggleEdit = () => setIsEditing((current) => !current);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            await updateCourse(courseId, { title });
            toast.success("Title updated");
            toggleEdit();
            router.refresh();
        } catch {
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="mt-6 border border-white/5 bg-card/20 rounded-md p-4">
            <div className="font-medium flex items-center justify-between">
                Course Title / Título del Curso
                <Button onClick={toggleEdit} variant="ghost" size="sm">
                    {isEditing ? (
                        <>Cancel</>
                    ) : (
                        <>
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit
                        </>
                    )}
                </Button>
            </div>
            {!isEditing && (
                <p className="text-sm mt-2">
                    {initialData.title}
                </p>
            )}
            {isEditing && (
                <form onSubmit={onSubmit} className="space-y-4 mt-4">
                    <input
                        disabled={isLoading}
                        className="flex h-9 w-full rounded-md border border-input bg-background/50 px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. 'Advanced Astro-Web Development'"
                    />
                    <div className="flex items-center gap-x-2">
                        <Button
                            disabled={isLoading || !title}
                            type="submit"
                            size="sm"
                        >
                            Save
                        </Button>
                    </div>
                </form>
            )}
        </div>
    )
}
