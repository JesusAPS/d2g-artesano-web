"use client";

import { useState } from "react";
import { FileUpload } from "@/shared/ui/file-upload";
import { Label } from "@/shared/ui/label";
import { Input } from "@/shared/ui/input";

export function AvatarForm({ currentImage }: { currentImage?: string | null }) {
    const [imageUrl, setImageUrl] = useState(currentImage || "");

    return (
        <div className="space-y-2">
            <Label>Profile Picture / Foto de Perfil</Label>
            {/* Hidden input to send data to server action */}
            <Input type="hidden" name="image" value={imageUrl} />

            <FileUpload
                endpoint="userAvatar"
                value={imageUrl}
                onChange={(url) => setImageUrl(url || "")}
            />
            <div className="text-xs text-muted-foreground">
                Replaces the default Zodiac avatar.
            </div>
        </div>
    );
}
