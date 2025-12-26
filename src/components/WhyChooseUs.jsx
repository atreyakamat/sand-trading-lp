import { Check, Star, Sparkles } from 'lucide-react'

const reasons = [
    {
        title: 'Trusted Local Supplier',
        description: 'Established presence in Balkur with a reputation for reliability and honesty.',
        icon: '🏆',
    },
    {
        title: 'Quality-Tested Materials',
        description: 'All materials undergo quality checks to ensure they meet construction standards.',
        icon: '✓',
    },
    {
        title: 'Timely Delivery',
        description: 'We understand project timelines. Expect prompt and scheduled deliveries.',
        icon: '🚚',
    },
    {
        title: 'Competitive Pricing',
        description: 'Fair and transparent pricing with no hidden costs. Value for your money.',
        icon: '💰',
    },
    {
        title: 'Direct Owner Contact',
        description: 'Speak directly with Gajanan Naik (Surya) for personalized service.',
        icon: '👤',
    },
    {
        title: 'Bulk Order Support',
        description: 'Equipped to handle large construction projects with consistent supply.',
        icon: '📦',
    },
]

const WhyChooseUs = () => {
    return (
        <section id="why-choose-us" className="py-20 lg:py-28 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-96 h-96 bg-sand-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
            }}></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 bg-sand-500/20 text-sand-400 font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-6">
                        <Sparkles className="w-4 h-4" />
                        Why Choose Us
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Why Sara Sand Balkur?
                    </h2>
                    <p className="text-lg text-stone-400">
                        We're not just suppliers — we're your partners in building Karnataka's future.
                    </p>
                </div>

                {/* Reasons Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((reason, index) => (
                        <div
                            key={reason.title}
                            className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-sand-400/50 hover:bg-white/15 transition-all duration-500 hover:-translate-y-2"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Icon */}
                            <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {reason.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sand-300 transition-colors duration-300">
                                {reason.title}
                            </h3>

                            {/* Description */}
                            <p className="text-stone-400 group-hover:text-stone-300 transition-colors duration-300 leading-relaxed">
                                {reason.description}
                            </p>

                            {/* Decorative Corner */}
                            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-sand-500/30 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10">
                        <div className="text-center sm:text-left">
                            <p className="text-white font-bold text-xl mb-1">Ready to start your project?</p>
                            <p className="text-stone-400">Get in touch for a free quote today</p>
                        </div>
                        <a
                            href="tel:+919449772123"
                            className="bg-gradient-to-r from-sand-400 to-amber-500 hover:from-sand-500 hover:to-amber-600 text-stone-900 font-bold px-10 py-4 rounded-2xl shadow-lg shadow-sand-500/25 hover:shadow-xl hover:shadow-sand-500/30 transform hover:-translate-y-1 transition-all duration-300 text-lg"
                        >
                            📞 Call Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs
