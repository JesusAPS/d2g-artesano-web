import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { Ghost, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="text-center space-y-8 max-w-md animate-in fade-in zoom-in duration-500">

                {/* Visual Icon */}
                <div className="relative inline-block">
                    <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full"></div>
                    <Ghost className="w-32 h-32 text-slate-400 relative z-10 animate-bounce" strokeWidth={1} />
                </div>

                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        Loss of Signal
                    </h1>
                    <p className="text-slate-400 text-lg">
                        It looks like you've drifted into the unknown void. The page you're looking for doesn't exist in this timeline.
                        <br />
                        <span className="italic text-sm text-slate-600 block mt-2">
                            (Error 404: Page Not Found)
                        </span>
                    </p>
                </div>

                <div className="pt-4">
                    <Link href="/">
                        <Button size="lg" className="rounded-full shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 transition-all">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Return to Base
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
