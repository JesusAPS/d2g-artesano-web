import { prisma } from '@/shared/lib/prisma';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/shared/ui/table';
import { Badge } from '@/shared/ui/badge';
import { DollarSign, CreditCard, Download } from 'lucide-react';
import { Button } from '@/shared/ui/button';

export default async function FinancePage() {
    const orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: { user: true },
        take: 50
    });

    const totalRevenue = await prisma.order.aggregate({
        _sum: { amount: true },
        where: { status: 'APPROVED' }
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Resumen Financiero</h1>
                <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" /> Exportar CSV
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${totalRevenue._sum.amount?.toFixed(2) || '0.00'}</div>
                    </CardContent>
                </Card>
                <Card className="bg-card/30 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pagos Pendientes</CardTitle>
                        <CreditCard className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$0.00</div>
                        <p className="text-xs text-muted-foreground">Todo al día</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-card/30 border-white/10">
                <CardHeader>
                    <CardTitle>Transacciones Recientes</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-white/5 border-white/10">
                                <TableHead>Fecha</TableHead>
                                <TableHead>Usuario</TableHead>
                                <TableHead>Monto</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                        No se encontraron transacciones.
                                    </TableCell>
                                </TableRow>
                            )}
                            {orders.map((order) => (
                                <TableRow key={order.id} className="hover:bg-white/5 border-white/10">
                                    <TableCell className="text-muted-foreground">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{order.user.name}</span>
                                            <span className="text-xs text-muted-foreground">{order.user.email}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-bold">
                                        ${order.amount.toFixed(2)}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={
                                                order.status === 'APPROVED' ? 'border-green-500 text-green-500' :
                                                    order.status === 'PENDING' ? 'border-yellow-500 text-yellow-500' : 'border-red-500 text-red-500'
                                            }
                                        >
                                            {order.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button size="sm" variant="ghost">Ver Detalles</Button>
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
