import { Sparkles } from "lucide-react";

export default function Loading() {
    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center space-y-4">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />
                </div>
            </div>
            <p className="text-slate-400 text-sm animate-pulse tracking-widest uppercase">Aligning Stars...</p>
        </div>
    );
}
