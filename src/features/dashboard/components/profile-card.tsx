'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
import Image from 'next/image';
import { User, ZodiacSign } from '@prisma/client';
import { Sparkles } from 'lucide-react';

type ExtendedUser = User & {
    zodiacSign?: ZodiacSign | null;
}

interface ProfileCardProps {
    user: ExtendedUser;
}

export function ProfileCard({ user }: ProfileCardProps) {
    return (
        <Card className="h-full border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden relative group">
            {/* Ambient Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-500" />

            <CardHeader className="relative z-10">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">Cosmic Identity / Identidad Cósmica</CardTitle>
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                </div>
                <CardDescription>Your astral signature. / Tu firma astral.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 relative z-10">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Name / Nombre</p>
                    <p className="text-lg font-semibold">{user.name}</p>
                </div>

                <div className="pt-2 border-t border-white/10">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Zodiac Sign / Signo Zodiacal</p>
                    {user.zodiacSign ? (
                        <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
                            <div className="flex items-center gap-3">
                                <div className="relative w-12 h-12 shrink-0">
                                    {/* User must upload images to public/assets/zodiac/[sign].png */}
                                    <Image
                                        src={`/assets/zodiac/${user.zodiacSign.name.toLowerCase()}.png`}
                                        alt={user.zodiacSign.name}
                                        fill
                                        className="object-contain"
                                        onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                                            const target = e.target as HTMLImageElement;
                                            target.style.display = 'none';
                                        }}
                                    />
                                    {/* Fallback emoji if image fails to load (hidden by default, visible if image hidden?) 
                                        Actually onError is client side. 
                                        Let's just keep it simple: Image tag.
                                    */}
                                </div>
                                <div>
                                    <p className="font-bold text-primary text-lg">{user.zodiacSign.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        Element: {user.zodiacSign.element} • Planet: {user.zodiacSign.planet}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-2 text-sm italic opacity-80">
                                "{user.zodiacSign.strength}"
                            </p>
                        </div>
                    ) : (
                        <p className="text-sm italic text-muted-foreground">
                            Unknown (Please update your birth date) <br /> Desconocido (Actualiza tu fecha)
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
