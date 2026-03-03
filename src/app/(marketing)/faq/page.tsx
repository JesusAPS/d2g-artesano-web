

import { ArrowRight, HelpCircle, FileText, CreditCard } from "lucide-react";

export default function FAQPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
            <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">

                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-slate-400 text-lg">
                        Everything you need to know about your journey with D2G Artesano.
                    </p>
                </div>

                <div className="grid gap-6">
                    {/* Enrollment Section */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold flex items-center gap-2 text-purple-300">
                            <FileText className="w-5 h-5" /> Enrollment & Access
                        </h2>

                        <div className="grid gap-4">
                            <FAQItem
                                question="How do I access my courses?"
                                answer="Once you purchase a course, it will immediately appear in your 'Dashboard'. Simply log in and click on the course card to enter the classroom."
                            />
                            <FAQItem
                                question="Do the courses expire?"
                                answer="No! Once enrolled, you have lifetime access to the course content, including any future updates we make to the material."
                            />
                        </div>
                    </div>

                    {/* Payments Section */}
                    <div className="space-y-4 pt-6">
                        <h2 className="text-2xl font-semibold flex items-center gap-2 text-amber-300">
                            <CreditCard className="w-5 h-5" /> Payments & Refunds
                        </h2>

                        <div className="grid gap-4">
                            <FAQItem
                                question="What payment methods do you accept?"
                                answer="We accept major credit cards (via MercadoPago), as well as manual transfers via Zinli, Pago Móvil (Venezuela), and Binance Pay for your convenience."
                            />
                            <FAQItem
                                question="Can I request a refund?"
                                answer="Yes, we offer a 7-day satisfaction guarantee. If the course doesn't resonate with you, contact our support team for a full refund."
                            />
                        </div>
                    </div>

                    {/* Technical Section */}
                    <div className="space-y-4 pt-6">
                        <h2 className="text-2xl font-semibold flex items-center gap-2 text-blue-300">
                            <HelpCircle className="w-5 h-5" /> Technical Support
                        </h2>

                        <div className="grid gap-4">
                            <FAQItem
                                question="Can I watch the lessons on my mobile?"
                                answer="Absolutely. Our platform is fully responsive and optimized for mobile devices, tablets, and desktops."
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

// Simple internal Client Component for individual items to keep main page clean
function FAQItem({ question, answer }: { question: string, answer: string }) {
    return (
        <details className="group bg-white/5 border border-white/10 rounded-lg overflow-hidden transition-all hover:bg-white/10 open:bg-white/10 open:ring-1 open:ring-purple-500/30">
            <summary className="flex items-center justify-between p-4 cursor-pointer list-none text-lg font-medium select-none">
                {question}
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-open:rotate-90 text-slate-500 group-open:text-purple-400" />
            </summary>
            <div className="px-4 pb-4 text-slate-400 leading-relaxed border-t border-white/5 pt-4 animate-in fade-in slide-in-from-top-1">
                {answer}
            </div>
        </details>
    );
}
