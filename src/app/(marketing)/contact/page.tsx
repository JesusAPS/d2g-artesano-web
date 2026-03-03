'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
import { toast } from 'sonner';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        toast.success('Message sent! We will get back to you soon.');
        setIsLoading(false);
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-amber-200 mb-4">
                            Get in Touch
                        </h1>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Have questions about your cosmic journey? Our team of guides is here to help you navigate the stars.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                            <CardContent className="flex items-center gap-4 p-6">
                                <div className="p-3 rounded-full bg-purple-500/10 text-purple-400">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Email Us</h3>
                                    <p className="text-sm text-slate-400">support@d2gartesano.com</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                            <CardContent className="flex items-center gap-4 p-6">
                                <div className="p-3 rounded-full bg-amber-500/10 text-amber-400">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Call Us</h3>
                                    <p className="text-sm text-slate-400">+1 (555) 123-4567</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                            <CardContent className="flex items-center gap-4 p-6">
                                <div className="p-3 rounded-full bg-blue-500/10 text-blue-400">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Visit HQ</h3>
                                    <p className="text-sm text-slate-400">123 Cosmic Way, Starlight City</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Contact Form */}
                <Card className="bg-slate-900/50 border-white/10 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Send a Message</CardTitle>
                        <CardDescription>We usually respond within 24 hours.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First name</Label>
                                    <Input id="firstName" placeholder="Orion" required className="bg-white/5 border-white/10" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last name</Label>
                                    <Input id="lastName" placeholder="Nebula" required className="bg-white/5 border-white/10" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="orion@example.com" required className="bg-white/5 border-white/10" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <textarea
                                    id="message"
                                    className="flex w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
                                    placeholder="Tell us about your inquiry..."
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading ? (
                                    <>Sending...</>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4 mr-2" /> Send Message
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
