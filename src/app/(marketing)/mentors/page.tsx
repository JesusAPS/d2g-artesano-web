import { Card, CardContent } from "@/shared/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Star, Sparkles, Instagram, Twitter, Linkedin, Globe } from "lucide-react";

const MENTORS = [
    {
        name: "Elena Solaris",
        role: "Astrology Master",
        bio: "With over 15 years of experience decoding the stars, Elena specializes in karmic astrology and soul purpose discovery.",
        specialties: ["Natal Charts", "Karmic Astrology", "Synastry"],
        image: "/assets/mentors/elena.jpg" // Placeholder path
    },
    {
        name: "Dr. Aris Thorne",
        role: "Spiritual Alchemist",
        bio: "A pioneer in blending quantum physics with ancient mysticism. Dr. Thorne teaches how to transmute energy for personal growth.",
        specialties: ["Alchemy", "Energy Healing", "Meditation"],
        image: "/assets/mentors/aris.jpg"
    },
    {
        name: "Sofia Luna",
        role: "Tarot Grandmaster",
        bio: "Sofia sees the tarot not just as a divination tool, but as a mirror of the soul. Her intuitive approach has guided thousands.",
        specialties: ["Tarot", "Intuitive Guidance", "Archetypes"],
        image: "/assets/mentors/luna.jpg"
    }
];

export default function MentorsPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Header */}
                <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500">
                        Meet Our Guides
                    </h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Expertos artesanos del espíritu dedicados a iluminar tu camino.
                    </p>
                </div>

                {/* Mentors Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {MENTORS.map((mentor, index) => (
                        <Card
                            key={index}
                            className="bg-white/5 border-white/10 overflow-hidden hover:bg-white/10 transition-colors duration-300 group"
                        >
                            <div className="h-32 bg-gradient-to-r from-purple-900/50 to-blue-900/50 relative">
                                <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-20"></div>
                            </div>
                            <CardContent className="pt-0 relative px-6 pb-8">
                                {/* Avatar overlapping header */}
                                <div className="flex justify-center -mt-16 mb-4">
                                    <Avatar className="w-32 h-32 border-4 border-slate-950 shadow-xl group-hover:scale-105 transition-transform duration-300">
                                        <AvatarImage src={mentor.image} alt={mentor.name} />
                                        <AvatarFallback className="bg-slate-800 text-2xl font-bold">
                                            {mentor.name[0]}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>

                                <div className="text-center space-y-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
                                            {mentor.name}
                                            <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 text-xs">
                                                <Star className="w-3 h-3 mr-1 fill-amber-500" />
                                                Verified
                                            </Badge>
                                        </h3>
                                        <p className="text-purple-400 font-medium text-sm">{mentor.role}</p>
                                    </div>

                                    <p className="text-slate-400 text-sm leading-relaxed min-h-[80px]">
                                        {mentor.bio}
                                    </p>

                                    {/* Specialties */}
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {mentor.specialties.map((tag) => (
                                            <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Socials placeholder */}
                                    <div className="flex justify-center gap-4 pt-4 text-slate-500">
                                        <Sparkles className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                                        <Globe className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
