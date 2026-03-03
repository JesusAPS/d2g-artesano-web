'use client';

import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { Label } from '@/shared/ui/label';
import { createCourse } from '@/features/teacher/actions/create-course';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateCoursePage() {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [title, setTitle] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        startTransition(async () => {
            try {
                await createCourse(title);
            } catch (error) {
                console.error("Failed to create course", error);
                // Simple error handling
            }
        });
    }

    return (
        <div className="max-w-2xl mx-auto flex h-full p-6">
            <div className="flex-1 h-[80vh] flex flex-col justify-center">
                <h1 className="text-2xl font-semibold">
                    Name your course / Nombra tu curso
                </h1>
                <p className="text-sm text-muted-foreground mt-2">
                    What would you like to name your course? Don't worry, you can change this later.
                    <br /> ¿Cómo te gustaría llamar a tu curso? No te preocupes, puedes cambiarlo después.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-8">
                    <div className="space-y-2">
                        <Label>Course Title / Título del Curso</Label>
                        <Input
                            disabled={isPending}
                            placeholder="e.g. Advanced Web Development"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="bg-background/20"
                        />
                    </div>

                    <div className="flex items-center gap-x-2">
                        <Link href="/teacher/courses">
                            <Button type="button" variant="ghost">
                                Cancel / Cancelar
                            </Button>
                        </Link>
                        <Button type="submit" disabled={!title || isPending}>
                            {isPending ? 'Creating... / Creando...' : 'Continue / Continuar'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
