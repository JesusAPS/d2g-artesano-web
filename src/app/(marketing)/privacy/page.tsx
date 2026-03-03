export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12">
            <article className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                <header className="space-y-4 border-b border-white/10 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-200">
                        Privacy Policy
                    </h1>
                    <p className="text-slate-400">
                        Last updated: February 1, 2026
                    </p>
                </header>

                <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
                        <p>
                            At D2G Artesano ("we," "our," or "us"), we are committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by D2G Artesano.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Personal Identification Information:</strong> Name, email address, and date of birth (used for Zodiac calculation).</li>
                            <li><strong>Payment Information:</strong> We do not store credit card details. Payments are processed via third-party providers (MercadoPago, Zinli, etc.).</li>
                            <li><strong>Usage Data:</strong> Information on how you interact with our courses and lessons.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
                        <p>
                            We use the information we collect to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>Provide, operate, and maintain our website.</li>
                            <li>Personalize your "Cosmic Hub" experience based on your Zodiac sign.</li>
                            <li>Process your transactions and manage your orders.</li>
                            <li>Send you emails about your course progress and updates.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">4. Data Protection</h2>
                        <p>
                            We implement a variety of security measures to maintain the safety of your personal information. Your password is hashed using bcrypt, and our traffic is encrypted via SSL.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-4">5. Contact Us</h2>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us at support@d2gartesano.com.
                        </p>
                    </section>
                </div>
            </article>
        </div>
    );
}
