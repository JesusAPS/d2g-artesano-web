export default function TermsPage() {
    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12">
            <article className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                <header className="space-y-4 border-b border-white/10 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-200">
                        Terms of Service
                    </h1>
                    <p className="text-slate-400">
                        Last updated: February 1, 2026
                    </p>
                </header>

                <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using D2G Artesano, you accept and agree to be bound by the terms and provision of this agreement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">2. Educational Content</h2>
                        <p>
                            The materials provided on this website are for educational and entertainment purposes only. Astrology and spiritual guidance are interpretive arts and should not be used as a substitute for professional medical, legal, or financial advice.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">3. User Accounts</h2>
                        <p>
                            You must be at least 18 years of age to register. You are responsible for maintaining the confidentiality of your account and password.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">4. Intellectual Property</h2>
                        <p>
                            All course materials, videos, images, and text content are the property of D2G Artesano and its instructors. You may not reproduce, distribute, or create derivative works from this content without explicit permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">5. Refunds</h2>
                        <p>
                            We offer a 7-day money-back guarantee for all course purchases. To request a refund, please contact support within 7 days of your purchase.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">6. Changes to Terms</h2>
                        <p>
                            We reserve the right to modify these terms at any time. Your continued use of the site after any such changes constitutes your acceptance of the new Terms of Service.
                        </p>
                    </section>
                </div>
            </article>
        </div>
    );
}
