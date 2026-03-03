"use client";

interface VideoPlayerProps {
    videoUrl: string | null;
    title: string;
}

export const VideoPlayer = ({ videoUrl, title }: VideoPlayerProps) => {
    if (!videoUrl) {
        return (
            <div className="aspect-video bg-black/40 rounded-xl border border-white/5 flex items-center justify-center text-muted-foreground shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-purple-500/5 group-hover:opacity-75 transition-opacity" />
                <div className="text-center space-y-2 z-10 p-6">
                    <p className="text-4xl text-white/20">🎥</p>
                    <p>No video content available for this lesson.</p>
                </div>
            </div>
        );
    }

    // Check if it's a youtube embed
    // This is a naive check, normally we'd parse ID
    const isYoutube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');

    return (
        <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black">
            {isYoutube ? (
                <iframe
                    src={videoUrl.replace('watch?v=', 'embed/')}
                    title={title}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            ) : (
                <video
                    controls
                    className="absolute top-0 left-0 w-full h-full"
                    poster="/assets/video-placeholder.png"
                >
                    <source src={videoUrl} />
                    Your browser does not support the video tag.
                </video>
            )}
        </div>
    );
}
