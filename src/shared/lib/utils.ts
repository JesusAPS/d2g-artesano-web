import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combines class names with tailwind-merge to handle conflicts.
 * Combina nombres de clases con tailwind-merge para manejar conflictos.
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
