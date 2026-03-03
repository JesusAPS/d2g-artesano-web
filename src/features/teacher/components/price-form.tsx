'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Pencil } from 'lucide-react';
import { updateCourse } from '@/features/teacher/actions/update-course';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

interface PriceFormProps {
    initialData: {
        price: number;
    };
    courseId: string;
}

export const PriceForm = ({
    initialData,
    courseId
}: PriceFormProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [price, setPrice] = useState(initialData.price);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const toggleEdit = () => setIsEditing((current) => !current);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            await updateCourse(courseId, { price: Number(price) });
            toast.success("Price updated");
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
                Course Price / Precio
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
                    initialData.price === undefined && "text-slate-500 italic"
                )}>
                    {initialData.price === 0 ? 'Free' : `$${initialData.price}`}
                </p>
            )}
            {isEditing && (
                <form onSubmit={onSubmit} className="space-y-4 mt-4">
                    <input
                        type="number"
                        step="0.01"
                        disabled={isLoading}
                        className="flex h-9 w-full rounded-md border border-input bg-background/50 px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        placeholder="Set a price for your course"
                    />
                    <div className="flex items-center gap-x-2">
                        <Button
                            disabled={isLoading}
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
