import { prisma } from '@/shared/lib/prisma';
import { Button } from '@/shared/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/shared/ui/table';
import { approveOrder, rejectOrder } from '@/features/admin/actions/orders';
import { Badge } from '@/shared/ui/badge';
import { ExternalLink } from 'lucide-react';

export default async function AdminOrdersPage() {
    const orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: true,
            course: true
        }
    });

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Order Management / Gestión de Pagos</h1>

            <div className="rounded-md border border-white/10 bg-card/30">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-white/5 border-white/10">
                            <TableHead>Date</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Course</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Proof</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                    No orders found.
                                </TableCell>
                            </TableRow>
                        )}
                        {orders.map((order) => (
                            <TableRow key={order.id} className="hover:bg-white/5 border-white/10">
                                <TableCell className="text-xs text-muted-foreground">
                                    {order.createdAt.toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-medium text-sm">{order.user.name}</span>
                                        <span className="text-xs text-muted-foreground">{order.user.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm">{order.course.title}</span>
                                    <div className="text-xs text-muted-foreground">${order.amount}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline">{order.paymentMethod}</Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        className={`
                                            ${order.status === 'APPROVED' ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30' : ''}
                                            ${order.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30' : ''}
                                            ${order.status === 'REJECTED' ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : ''}
                                        `}
                                    >
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {order.proofUrl && (
                                        <a
                                            href={order.proofUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                                        >
                                            View Image
                                            <ExternalLink className="w-3 h-3" />
                                        </a>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    {order.status === 'PENDING' && (
                                        <div className="flex justify-end gap-2">
                                            <form action={async () => {
                                                'use server';
                                                await approveOrder(order.id);
                                            }}>
                                                <Button size="sm" variant="default" className="h-7 text-xs bg-green-600 hover:bg-green-700">
                                                    Approve
                                                </Button>
                                            </form>
                                            <form action={async () => {
                                                'use server';
                                                await rejectOrder(order.id);
                                            }}>
                                                <Button size="sm" variant="destructive" className="h-7 text-xs">
                                                    Reject
                                                </Button>
                                            </form>
                                        </div>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
