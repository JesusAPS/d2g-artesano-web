"use client";

import { useState } from "react";
import { FileUpload } from "@/shared/ui/file-upload";
import { Button } from "@/shared/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Video, Pencil, PlusCircle } from "lucide-react";
// We need an updateLesson action similar to updateCourse
// For now, we'll just mock the update call or assume it exists
import { updateLesson } from "@/features/teacher/actions/lessons";

interface VideoFormProps {
    moduleId: string; // Not strictly needed if lessonId is enough for update
    lessonId: string;
    initialData: {
        videoUrl?: string | null;
    }
}

export const VideoForm = ({
    lessonId,
    initialData
}: VideoFormProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const router = useRouter();

    const toggleEdit = () => setIsEditing((current) => !current);

    const onSubmit = async (url?: string) => {
        try {
            // Assuming updateLesson exists and takes { videoUrl: string }
            await updateLesson(lessonId, { videoUrl: url });
            // toast.success("Lesson updated");
            toggleEdit();
            router.refresh();
        } catch {
            // toast.error("Something went wrong");
        }
    }

    return (
        <div className="mt-4 bg-card/20 border-white/5 p-4 rounded-md">
            <div className="font-medium flex items-center justify-between">
                Lesson Video / Video de la Lección
                <Button onClick={toggleEdit} variant="ghost" size="sm">
                    {isEditing && (
                        <>Cancel</>
                    )}
                    {!isEditing && !initialData.videoUrl && (
                        <>
                            <PlusCircle className="h-4 w-4 mr-2" />
                            Add video
                        </>
                    )}
                    {!isEditing && initialData.videoUrl && (
                        <>
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit video
                        </>
                    )}
                </Button>
            </div>
            {!isEditing && (
                !initialData.videoUrl ? (
                    <div className="flex items-center justify-center h-60 bg-white/5 rounded-md mt-2">
                        <Video className="h-10 w-10 text-muted-foreground" />
                    </div>
                ) : (
                    <div className="relative aspect-video mt-2">
                        <video
                            controls
                            className="w-full h-full rounded-md bg-black"
                            src={initialData.videoUrl}
                        />
                        <div className="text-xs text-muted-foreground mt-2">
                            Video loaded form UploadThing
                        </div>
                    </div>
                )
            )}
            {isEditing && (
                <div className="mt-2">
                    <FileUpload
                        endpoint="courseAttachment"
                        onChange={(url) => {
                            if (url) {
                                onSubmit(url);
                            }
                        }}
                    />
                    <div className="text-xs text-muted-foreground mt-4">
                        Upload video (mp4, mov, etc) or other assets.
                    </div>
                </div>
            )}
        </div>
    )
}
