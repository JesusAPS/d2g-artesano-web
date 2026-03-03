import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { auth } from '@/auth';

export default async function MarketingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    return (
        <div className="min-h-screen flex flex-col">
            <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
                <div className="container flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter hover:text-primary transition-colors">
                        <span className="text-2xl">⚡</span> D2G Artesano
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="/search" className="hover:text-primary transition-colors">Explore Courses</Link>
                        <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                        <Link href="/mentors" className="hover:text-primary transition-colors">Mentors</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        {session ? (
                            <Link href="/dashboard">
                                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                                    Go to Dashboard
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost">Log In</Button>
                                </Link>
                                <Link href="/register">
                                    <Button className="font-bold shadow-lg shadow-primary/25">Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1 pt-16">
                {children}
            </main>

            <footer className="border-t border-white/10 bg-black/20 py-12">
                <div className="container grid gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold">D2G Artesano</h3>
                        <p className="text-sm text-muted-foreground">
                            Awaken your potential through cosmic wisdom and spiritual mastery.
                            <br /> Despierta tu potencial a través de la sabiduría cósmica.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/search">Browse Courses</Link></li>
                            <li><Link href="#">Become a Mentor</Link></li>
                            <li><Link href="#">Success Stories</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="container mt-8 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
                    © 2024 D2G Artesano. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
