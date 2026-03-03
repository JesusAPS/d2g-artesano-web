'use client';

import { logout } from '@/features/auth/actions/logout.action';
import { Button } from '@/shared/ui/button';

export function LogoutButton() {
    return (
        <form action={logout}>
            <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                Sign Out / Salir
            </Button>
        </form>
    );
}
