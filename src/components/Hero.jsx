import { Phone, MessageCircle } from 'lucide-react'

const Hero = () => {
    const phoneNumber = '+919449772123'
    const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img
                    src="/images/hero-bg.jpg"
                    alt="Sand and stone materials"
                    className="w-full h-full object-cover animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-stone-900/85 via-stone-800/75 to-stone-900/85"></div>
            </div>

            {/* Animated Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-32 h-32 bg-sand-400/20 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-32 right-20 w-48 h-48 bg-amber-400/15 rounded-full blur-3xl animate-float-delayed"></div>
                <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-orange-400/10 rounded-full blur-2xl animate-float-slow"></div>
                <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-sand-300/15 rounded-full blur-2xl animate-pulse-slow"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 shadow-lg mb-8 animate-fade-in-down">
                    <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
                    <span className="text-sm font-semibold text-white tracking-wide">Trusted Local Supplier Since Years</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up drop-shadow-lg">
                    Reliable Sand & Stone
                    <span className="block bg-gradient-to-r from-sand-300 via-amber-400 to-sand-400 bg-clip-text text-transparent animate-gradient-x">
                        Supply in Balkur, Karnataka
                    </span>
                </h1>

                {/* Sub-headline */}
                <p className="text-lg sm:text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto mb-12 animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
                    Government-approved sand, crushed stone & red stone for all your construction needs.
                    <span className="block mt-2 text-sand-300 font-medium">Quality materials • Timely delivery • Fair pricing</span>
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <a
                        href={`tel:${phoneNumber}`}
                        className="group flex items-center gap-3 bg-white hover:bg-sand-50 text-stone-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-white/25 transform hover:-translate-y-2 hover:scale-105 transition-all duration-300"
                    >
                        <Phone className="w-6 h-6 group-hover:animate-wiggle text-stone-700" />
                        Call Now
                    </a>
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-green-500/25 transform hover:-translate-y-2 hover:scale-105 transition-all duration-300"
                    >
                        <MessageCircle className="w-6 h-6 group-hover:animate-wiggle" />
                        WhatsApp Enquiry
                    </a>
                </div>

                {/* Phone Number Display */}
                <div className="mt-10 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    <a
                        href={`tel:${phoneNumber}`}
                        className="inline-flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white hover:text-sand-300 transition-colors duration-300 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/10 hover:border-sand-400/50 hover:bg-white/10"
                    >
                        <span className="text-3xl animate-bounce-slow">📞</span>
                        +91 94497 72123
                    </a>
                </div>

                {/* Trust Badges */}
                <div className="mt-12 flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                    {['Quality Assured', 'On-Time Delivery', 'Best Rates'].map((badge, index) => (
                        <span
                            key={badge}
                            className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-stone-300 font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                            style={{ animationDelay: `${0.9 + index * 0.1}s` }}
                        >
                            ✓ {badge}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero
