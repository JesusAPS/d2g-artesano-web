'use client';

import { useEffect } from 'react';
import { Button } from '@/shared/ui/button';
import { AlertOctagon, RefreshCcw } from 'lucide-react';
import { Card } from '@/shared/ui/card';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            <Card className="max-w-md w-full bg-slate-900/50 border-red-900/30 p-8 space-y-6 backdrop-blur-sm shadow-2xl animate-in fade-in slide-in-from-bottom-4">

                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-2">
                        <AlertOctagon className="w-8 h-8 text-red-500" />
                    </div>

                    <h2 className="text-2xl font-bold text-white">
                        Cosmic Interference
                    </h2>

                    <p className="text-slate-400">
                        Something unexpected happened in the system. Our architects have been notified of this anomaly.
                    </p>

                    {error.digest && (
                        <code className="text-xs bg-black/50 px-2 py-1 rounded text-slate-500 font-mono">
                            Event ID: {error.digest}
                        </code>
                    )}
                </div>

                <div className="flex flex-col gap-3 pt-4">
                    <Button
                        onClick={() => reset()}
                        variant="default"
                        className="w-full bg-white text-black hover:bg-slate-200"
                    >
                        <RefreshCcw className="w-4 h-4 mr-2" />
                        Try Again
                    </Button>

                    <Button
                        variant="ghost"
                        className="w-full text-slate-500 hover:text-white"
                        onClick={() => window.location.href = '/'}
                    >
                        Return to Safety
                    </Button>
                </div>
            </Card>
        </div>
    );
}
