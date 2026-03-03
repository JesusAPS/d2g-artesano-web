import { prisma } from '@/shared/lib/prisma';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table';
import { ShieldCheck, User, ShoppingCart } from 'lucide-react';

export default async function AuditPage() {
    // Simulate audit logs by fetching recent updates from Users and Orders
    const recentUsers = await prisma.user.findMany({
        take: 10,
        orderBy: { updatedAt: 'desc' },
        select: { id: true, name: true, email: true, updatedAt: true, role: true }
    });

    const recentOrders = await prisma.order.findMany({
        take: 10,
        orderBy: { updatedAt: 'desc' },
        include: { user: true }
    });

    // Merge and sort
    const activities = [
        ...recentUsers.map(u => ({
            id: u.id,
            type: 'USER_UPDATE',
            description: `User ${u.name || u.email} updated profile/role to ${u.role}`,
            date: u.updatedAt,
            user: u.name || 'Unknown',
            icon: User
        })),
        ...recentOrders.map(o => ({
            id: o.id,
            type: 'ORDER_UPDATE',
            description: `Order #${o.id.slice(0, 8)} status changed to ${o.status}`,
            date: o.updatedAt,
            user: o.user.name,
            icon: ShoppingCart
        }))
    ].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 20);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <ShieldCheck className="w-8 h-8 text-blue-500" />
                    Registros de Auditoría
                </h1>
            </div>

            <Card className="bg-card/30 border-white/10">
                <CardHeader>
                    <CardTitle>Actividad Reciente del Sistema</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-white/5 border-white/10">
                                <TableHead className="w-[50px]"></TableHead>
                                <TableHead>Fecha/Hora</TableHead>
                                <TableHead>Usuario / Actor</TableHead>
                                <TableHead>Acción</TableHead>
                                <TableHead>Detalles</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activities.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                        No hay actividad reciente registrada.
                                    </TableCell>
                                </TableRow>
                            )}
                            {activities.map((log) => (
                                <TableRow key={log.id + log.type} className="hover:bg-white/5 border-white/10">
                                    <TableCell>
                                        <log.icon className="w-4 h-4 text-muted-foreground" />
                                    </TableCell>
                                    <TableCell className="text-xs text-muted-foreground font-mono">
                                        {log.date.toLocaleString()}
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {log.user}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="text-[10px]">
                                            {log.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        {log.description}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
