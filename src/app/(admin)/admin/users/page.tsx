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
import { updateUserRole } from '@/features/admin/actions/users';
import { Role } from '@prisma/client';
import { Badge } from '@/shared/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';

export default async function UserManagementPage({
    searchParams
}: {
    searchParams: Promise<{ query?: string; zodiac?: string; page?: string }>
}) {
    const { query, zodiac, page: pageStr } = await searchParams;
    const queryStr = query || '';
    const zodiacFilter = zodiac || '';
    const page = Number(pageStr) || 1;
    const pageSize = 10;

    const whereCondition: any = {
        OR: [
            { name: { contains: queryStr, mode: 'insensitive' } },
            { email: { contains: queryStr, mode: 'insensitive' } },
        ]
    };

    if (zodiacFilter && zodiacFilter !== 'All') {
        whereCondition.zodiacSign = {
            name: zodiacFilter
        };
    }

    const totalUsers = await prisma.user.count({ where: whereCondition });
    const totalPages = Math.ceil(totalUsers / pageSize);

    const users = await prisma.user.findMany({
        where: whereCondition,
        orderBy: { createdAt: 'desc' },
        take: pageSize,
        skip: (page - 1) * pageSize,
        include: { zodiacSign: true }
    });

    const zodiacSigns = [
        "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
        "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold">Gestión de Usuarios</h1>
                <div className="flex gap-2 w-full md:w-auto">
                    <form className="flex gap-2 w-full md:w-auto">
                        <input type="hidden" name="page" value="1" /> {/* Reset page on search */}
                        <div className="relative">
                            <select
                                name="zodiac"
                                defaultValue={zodiacFilter}
                                className="h-9 rounded-md border border-input bg-background/50 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring appearance-none pr-8"
                            >
                                <option value="">Todos los Signos</option>
                                {zodiacSigns.map(sign => (
                                    <option key={sign} value={sign}>{sign}</option>
                                ))}
                            </select>
                        </div>

                        <input
                            name="query"
                            className="flex h-9 w-full md:w-[200px] rounded-md border border-input bg-background/50 px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            placeholder="Buscar usuarios..."
                            defaultValue={queryStr}
                        />
                        <Button size="sm" type="submit">Filtrar</Button>
                    </form>
                </div>
            </div>

            <div className="rounded-md border border-white/10 bg-card/30">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-white/5 border-white/10">
                            <TableHead className="w-[100px]">Fecha</TableHead>
                            <TableHead>Usuario</TableHead>
                            <TableHead>Rol</TableHead>
                            <TableHead>Signo</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                    No se encontraron usuarios con los filtros actuales.
                                </TableCell>
                            </TableRow>
                        )}
                        {users.map((user) => (
                            <TableRow key={user.id} className="hover:bg-white/5 border-white/10">
                                <TableCell className="font-medium text-xs text-muted-foreground">
                                    {user.createdAt.toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={`/assets/zodiac/${user.zodiacSign?.name.toLowerCase()}.png`} />
                                            <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{user.name}</span>
                                            <span className="text-xs text-muted-foreground">{user.email}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant="outline"
                                        className={`
                                            ${user.role === 'ADMIN' ? 'border-red-500 text-red-500' : ''}
                                            ${user.role === 'INSTRUCTOR' ? 'border-purple-500 text-purple-500' : ''}
                                            ${user.role === 'USER' ? 'border-blue-500 text-blue-500' : ''}
                                        `}
                                    >
                                        {user.role}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {user.zodiacSign ? (
                                        <div className="flex items-center gap-2">
                                            <span>{user.zodiacSign.name}</span>
                                        </div>
                                    ) : (
                                        <span className="text-muted-foreground italic text-xs">Desc.</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        {/* Quick Actions Forms */}
                                        {user.role !== 'INSTRUCTOR' && user.role !== 'ADMIN' && (
                                            <form action={async () => {
                                                'use server';
                                                await updateUserRole(user.id, Role.INSTRUCTOR);
                                            }}>
                                                <Button size="sm" variant="outline" className="h-7 text-xs border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-400">
                                                    Ascender a Instructor
                                                </Button>
                                            </form>
                                        )}

                                        {user.role === 'INSTRUCTOR' && (
                                            <form action={async () => {
                                                'use server';
                                                await updateUserRole(user.id, Role.USER);
                                            }}>
                                                <Button size="sm" variant="ghost" className="h-7 text-xs text-muted-foreground hover:text-white">
                                                    Degradar
                                                </Button>
                                            </form>
                                        )}
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    Página {page} de {totalPages === 0 ? 1 : totalPages} ({totalUsers} usuarios)
                </p>
                <div className="flex gap-2">
                    {page > 1 && (
                        <form>
                            <input type="hidden" name="query" value={queryStr} />
                            <input type="hidden" name="zodiac" value={zodiacFilter} />
                            <input type="hidden" name="page" value={page - 1} />
                            <Button size="sm" variant="outline" type="submit">Anterior</Button>
                        </form>
                    )}
                    {page < totalPages && (
                        <form>
                            <input type="hidden" name="query" value={queryStr} />
                            <input type="hidden" name="zodiac" value={zodiacFilter} />
                            <input type="hidden" name="page" value={page + 1} />
                            <Button size="sm" variant="outline" type="submit">Siguiente</Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
