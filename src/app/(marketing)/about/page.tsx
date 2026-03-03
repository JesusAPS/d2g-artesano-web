import { Card } from "@/shared/ui/card";
import { Sparkles, Heart, Globe, Star } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-black text-white p-6 md:p-12">
            <div className="max-w-4xl mx-auto space-y-16">
                {/* Hero Section */}
                <section className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="inline-flex items-center justify-center p-3 bg-purple-500/10 rounded-full mb-4 ring-1 ring-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                        <Sparkles className="w-8 h-8 text-purple-400 mr-2" />
                        <span className="text-purple-200 font-medium tracking-wide text-sm uppercase">Nuestra Esencia</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white pb-2">
                        Despertando al <br /> Artesano Cósmico
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Que vive en ti, esperando ser descubierto.
                    </p>
                </section>

                {/* Mission & Vision Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="p-8 bg-white/5 border-white/10 hover:border-amber-500/30 transition-all duration-300 group">
                        <div className="bg-amber-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Star className="w-6 h-6 text-amber-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Nuestra Misión</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Proveer educación accesible y de alta calidad en artes espirituales y astrología, empoderando a los individuos para entenderse a sí mismos y al universo que los rodea.
                        </p>
                    </Card>

                    <Card className="p-8 bg-white/5 border-white/10 hover:border-purple-500/30 transition-all duration-300 group">
                        <div className="bg-purple-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Globe className="w-6 h-6 text-purple-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Nuestra Visión</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Un mundo donde la alfabetización espiritual sea tan común como leer y escribir, fomentando una comunidad global de seres conscientes e interconectados.
                        </p>
                    </Card>
                </div>

                {/* Story Section */}
                <section className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                        <Heart className="w-64 h-64 text-white" />
                    </div>

                    <div className="relative z-10 max-w-2xl">
                        <h2 className="text-3xl font-bold text-white mb-6">Orígenes</h2>
                        <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
                            <p>
                                D2G Artesano comenzó como un pequeño círculo de entusiastas de la astrología buscando decodificar el lenguaje de las estrellas. Lo que empezó como reuniones informales rápidamente creció en un movimiento.
                            </p>
                            <p>
                                Nos dimos cuenta de que la espiritualidad moderna necesitaba un enfoque estructurado pero con alma. Sin dogmas, solo herramientas puras para el autodescubrimiento.
                            </p>
                            <p className="text-amber-200/80 italic">
                                "Somos artesanos de nuestro propio destino, esculpiendo nuestra realidad con la luz de la consciencia."
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
