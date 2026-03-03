import { prisma } from '@/shared/lib/prisma';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/card';
import { AnalyticsCharts } from '@/features/admin/components/analytics-charts';
import { DollarSign, Users, TrendingUp } from 'lucide-react';

export default async function AnalyticsPage() {
    // Determine real stats
    const totalUsers = await prisma.user.count();
    const totalRevenue = await prisma.order.aggregate({
        _sum: { amount: true },
        where: { status: 'APPROVED' }
    });
    const totalCourses = await prisma.course.count({ where: { isPublished: true } });

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <h1 className="text-3xl font-bold">Analíticas e Insights</h1>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${totalRevenue._sum.amount?.toFixed(2) || '0.00'}</div>
                        <p className="text-xs text-muted-foreground">+20.1% respecto al mes pasado</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Estudiantes Activos</CardTitle>
                        <Users className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalUsers}</div>
                        <p className="text-xs text-muted-foreground">+180 desde la última hora</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ventas de Cursos</CardTitle>
                        <TrendingUp className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">+19% respecto al mes pasado</p>
                    </CardContent>
                </Card>
            </div>

            <AnalyticsCharts />
        </div>
    );
}
