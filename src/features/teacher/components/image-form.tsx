"use client";

import { useState } from "react";
import { FileUpload } from "@/shared/ui/file-upload";
import { Button } from "@/shared/ui/button";
import { updateCourse } from "@/features/teacher/actions/update-course";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ImageIcon, Pencil, PlusCircle } from "lucide-react";

interface ImageFormProps {
    courseId: string;
    initialData: {
        imageUrl?: string | null;
    }
}

export const ImageForm = ({
    courseId,
    initialData
}: ImageFormProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const router = useRouter();

    const toggleEdit = () => setIsEditing((current) => !current);

    const onSubmit = async (url?: string) => {
        try {
            await updateCourse(courseId, { imageUrl: url });
            // toast.success("Course updated");
            toggleEdit();
            router.refresh();
        } catch {
            // toast.error("Something went wrong");
        }
    }

    return (
        <div className="mt-4 bg-card/20 border-white/5 p-4 rounded-md">
            <div className="font-medium flex items-center justify-between">
                Course Image / Portada
                <Button onClick={toggleEdit} variant="ghost" size="sm">
                    {isEditing && (
                        <>Cancel</>
                    )}
                    {!isEditing && !initialData.imageUrl && (
                        <>
                            <PlusCircle className="h-4 w-4 mr-2" />
                            Add image
                        </>
                    )}
                    {!isEditing && initialData.imageUrl && (
                        <>
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit image
                        </>
                    )}
                </Button>
            </div>
            {!isEditing && (
                !initialData.imageUrl ? (
                    <div className="flex items-center justify-center h-60 bg-white/5 rounded-md mt-2">
                        <ImageIcon className="h-10 w-10 text-muted-foreground" />
                    </div>
                ) : (
                    <div className="relative aspect-video mt-2">
                        <Image
                            alt="Upload"
                            fill
                            className="object-cover rounded-md"
                            src={initialData.imageUrl}
                        />
                    </div>
                )
            )}
            {isEditing && (
                <div className="mt-2">
                    <FileUpload
                        endpoint="courseImage"
                        onChange={(url) => {
                            if (url) {
                                onSubmit(url);
                            }
                        }}
                    />
                    <div className="text-xs text-muted-foreground mt-4">
                        16:9 aspect ratio recommended
                    </div>
                </div>
            )}
        </div>
    )
}
