import { auth } from '@/auth';
import { prisma } from '@/shared/lib/prisma';
import { redirect } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { reportPayment } from '@/features/checkout/actions/report-payment';
import Image from 'next/image';

export default async function CheckoutPage({
    params
}: {
    params: Promise<{ courseId: string }>
}) {
    const { courseId } = await params;
    const session = await auth();
    if (!session?.user?.email) redirect('/login');

    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: { instructor: true }
    });

    if (!course) redirect('/search');

    return (
        <div className="container max-w-4xl py-12">
            <h1 className="text-3xl font-bold mb-8">Checkout / Finalizar Compra</h1>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Order Summary */}
                <div className="space-y-6">
                    <Card className="bg-card/30 border-white/10">
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="aspect-video relative rounded-md overflow-hidden bg-black/50">
                                {/* Image Placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center text-4xl">📚</div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{course.title}</h3>
                                <p className="text-sm text-muted-foreground">{course.description}</p>
                            </div>
                            <div className="flex justify-between items-center py-4 border-t border-white/10">
                                <span className="text-muted-foreground">Total</span>
                                <span className="text-2xl font-bold text-primary">${course.price}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Payment Methods */}
                <div>
                    <Tabs defaultValue="online" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="online">Online Payment</TabsTrigger>
                            <TabsTrigger value="manual">Manual Transfer</TabsTrigger>
                        </TabsList>

                        <TabsContent value="online">
                            <Card className="bg-card/20 border-white/10 mt-4">
                                <CardHeader>
                                    <CardTitle>Credit/Debit Card (Mercado Pago)</CardTitle>
                                    <CardDescription>Instant access. Secure payment.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="p-4 rounded-md bg-blue-500/10 border border-blue-500/20 text-sm text-blue-200">
                                        <p>Mercado Pago integration is coming soon.</p>
                                    </div>
                                    <Button className="w-full" disabled>Pay Now (Simulated)</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="manual">
                            <Card className="bg-card/20 border-white/10 mt-4">
                                <CardHeader>
                                    <CardTitle>Report Payment / Reportar Pago</CardTitle>
                                    <CardDescription>
                                        Use Zinli, Pago Móvil, or Binance.
                                        <br /> Access approved in 24h.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form action={reportPayment} className="space-y-4">
                                        <input type="hidden" name="courseId" value={course.id} />
                                        <input type="hidden" name="amount" value={course.price} />

                                        <div className="p-3 rounded-md bg-white/5 text-xs text-muted-foreground space-y-2">
                                            <p><strong className="text-white">Zinli:</strong> pagos@d2g.com</p>
                                            <p><strong className="text-white">Pago Móvil:</strong> 0414-0000000 (V-12345678) - Banco Artesano</p>
                                            <p><strong className="text-white">Binance Pay:</strong> 123456789</p>
                                        </div>

                                        <div className="space-y-2">
                                            <select
                                                name="method"
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                required
                                            >
                                                <option value="" disabled selected>Select Method / Método</option>
                                                <option value="ZINLI">Zinli</option>
                                                <option value="PAGO_MOVIL">Pago Móvil</option>
                                                <option value="BINANCE">Binance Pay</option>
                                                <option value="ZELLE">Zelle</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <input
                                                name="reference"
                                                placeholder="Reference Number / Nro Referencia"
                                                className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                required
                                            />
                                            <p className="text-xs text-muted-foreground">
                                                Paste the transaction ID or link to screenshot.
                                            </p>
                                        </div>

                                        <Button type="submit" className="w-full">Report Payment / Enviar</Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
