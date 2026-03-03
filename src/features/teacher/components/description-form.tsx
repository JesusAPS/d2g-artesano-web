'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Pencil } from 'lucide-react';
import { updateCourse } from '@/features/teacher/actions/update-course';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

interface DescriptionFormProps {
    initialData: {
        description: string | null;
    };
    courseId: string;
}

export const DescriptionForm = ({
    initialData,
    courseId
}: DescriptionFormProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [description, setDescription] = useState(initialData.description || '');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const toggleEdit = () => setIsEditing((current) => !current);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            await updateCourse(courseId, { description });
            toast.success("Description updated");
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
                Course Description / Descripción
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
                <p className={cn(
                    "text-sm mt-2",
                    !initialData.description && "text-slate-500 italic"
                )}>
                    {initialData.description || "No description"}
                </p>
            )}
            {isEditing && (
                <form onSubmit={onSubmit} className="space-y-4 mt-4">
                    <textarea
                        disabled={isLoading}
                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="e.g. 'This course covers...'"
                    />
                    <div className="flex items-center gap-x-2">
                        <Button
                            disabled={isLoading || !description}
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
