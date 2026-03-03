"use client"

import { UploadDropzone } from "@/shared/lib/uploadthing"
import { type OurFileRouter } from "@/app/api/uploadthing/core"
import { toast } from "sonner" // Assuming you use sonner or similar, else simple alert
import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "@/shared/ui/button"

interface FileUploadProps {
    onChange: (url?: string) => void
    value?: string
    endpoint: keyof OurFileRouter
}

export const FileUpload = ({
    onChange,
    value,
    endpoint
}: FileUploadProps) => {
    // If we have a value and it is an image, show preview
    const fileType = value?.split('.').pop();

    if (value && endpoint === 'courseImage') {
        return (
            <div className="relative aspect-video h-40 mt-2">
                <Image
                    fill
                    src={value}
                    alt="Upload"
                    className="object-cover rounded-md"
                />
                <Button
                    onClick={() => onChange('')}
                    className="absolute top-1 right-1 h-6 w-6 p-0 rounded-full bg-red-500 hover:bg-red-600 text-white"
                    type="button"
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>
        )
    }

    if (value && endpoint !== 'courseImage') {
        return (
            <div className="flex items-center gap-2 p-2 mt-2 bg-white/10 rounded-md border border-white/10">
                <span className="text-xs truncate max-w-[200px]">{value}</span>
                <Button
                    onClick={() => onChange('')}
                    className="h-6 w-6 p-0 rounded-full bg-red-500 hover:bg-red-600 text-white ml-auto"
                    type="button"
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>
        )
    }

    return (
        <UploadDropzone
            endpoint={endpoint}
            onClientUploadComplete={(res) => {
                onChange(res?.[0].url);
                // toast.success("Upload completed");
            }}
            onUploadError={(error: Error) => {
                console.error(error);
                // toast.error(`Error: ${error.message}`);
            }}
            className="w-full ut-button:bg-primary ut-button:ut-readying:bg-primary/50 ut-label:text-primary"
        />
    )
}
