import { Card } from "@/shared/ui/card";

export default function DashboardLoading() {
    return (
        <div className="p-6 space-y-6 animate-pulse">
            {/* Header Skeleton */}
            <div className="h-8 bg-slate-200/50 dark:bg-slate-800/50 rounded-md w-1/3 mb-8"></div>

            {/* Stats Grid Skeleton */}
            <div className="grid md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="p-6 h-32 bg-slate-200/20 dark:bg-slate-800/20 border-white/5"></Card>
                ))}
            </div>

            {/* Content Skeleton */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
                <Card className="h-64 bg-slate-200/20 dark:bg-slate-800/20 border-white/5"></Card>
                <Card className="h-64 bg-slate-200/20 dark:bg-slate-800/20 border-white/5"></Card>
            </div>
        </div>
    );
}
