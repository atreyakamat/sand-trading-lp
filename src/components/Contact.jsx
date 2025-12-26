import { Phone, MessageCircle, MapPin, User, Clock, Sparkles } from 'lucide-react'

const Contact = () => {
    const phoneNumber = '+919449772123'
    const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}?text=Hello!%20I%20am%20interested%20in%20your%20sand%20and%20stone%20materials.`

    return (
        <section id="contact" className="py-20 lg:py-28 bg-gradient-to-br from-sand-100 via-sand-50 to-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sand-300/40 rounded-full blur-3xl -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-orange-200/20 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 bg-sand-200 text-sand-700 font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-6">
                        <Sparkles className="w-4 h-4" />
                        Get In Touch
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mb-6">
                        Contact Us Today
                    </h2>
                    <p className="text-lg text-stone-600">
                        Ready to discuss your construction material needs? Reach out to us directly — no forms, just conversation.
                    </p>
                </div>

                {/* Contact Card */}
                <div className="max-w-5xl mx-auto">
                    <div className="bg-white rounded-[2rem] shadow-2xl shadow-sand-200/50 overflow-hidden border border-sand-100">
                        <div className="grid md:grid-cols-2">
                            {/* Left - Contact Info */}
                            <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 p-10 lg:p-14 text-white relative overflow-hidden">
                                {/* Decorative */}
                                <div className="absolute top-0 right-0 w-40 h-40 bg-sand-500/10 rounded-full blur-2xl"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>

                                <h3 className="text-2xl font-bold mb-10 relative z-10">Contact Information</h3>

                                <div className="space-y-8 relative z-10">
                                    {/* Phone */}
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gradient-to-br from-sand-400 to-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            <Phone className="w-6 h-6 text-stone-900" />
                                        </div>
                                        <div>
                                            <p className="text-stone-400 text-sm mb-1 font-medium">Phone Number</p>
                                            <a
                                                href={`tel:${phoneNumber}`}
                                                className="text-2xl font-bold hover:text-sand-300 transition-colors duration-300"
                                            >
                                                +91 94497 72123
                                            </a>
                                        </div>
                                    </div>

                                    {/* Contact Person */}
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            <User className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-stone-400 text-sm mb-1 font-medium">Contact Person</p>
                                            <p className="text-xl font-bold">Gajanan Naik (Surya)</p>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            <MapPin className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-stone-400 text-sm mb-1 font-medium">Location</p>
                                            <p className="text-lg font-bold">Idagunji, Balkur</p>
                                            <p className="text-stone-400">Karnataka, India</p>
                                        </div>
                                    </div>

                                    {/* Availability */}
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            <Clock className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-stone-400 text-sm mb-1 font-medium">Availability</p>
                                            <p className="text-lg font-bold">Mon - Sat: 8 AM - 7 PM</p>
                                            <p className="text-stone-400">Sunday by appointment</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right - CTAs */}
                            <div className="p-10 lg:p-14 flex flex-col justify-center bg-gradient-to-br from-white to-sand-50">
                                <h3 className="text-2xl font-bold text-stone-900 mb-4">
                                    Get Your Quote Now
                                </h3>
                                <p className="text-stone-600 mb-10 text-lg leading-relaxed">
                                    We believe in direct communication. Call or WhatsApp us for immediate assistance and pricing.
                                </p>

                                {/* CTA Buttons */}
                                <div className="space-y-4">
                                    <a
                                        href={`tel:${phoneNumber}`}
                                        className="flex items-center justify-center gap-4 bg-gradient-to-r from-stone-900 to-stone-800 hover:from-stone-800 hover:to-stone-700 text-white w-full py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <Phone className="w-6 h-6" />
                                        Call +91 94497 72123
                                    </a>
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-4 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white w-full py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <MessageCircle className="w-6 h-6" />
                                        WhatsApp Enquiry
                                    </a>
                                </div>

                                {/* Trust Note */}
                                <div className="mt-10 flex items-center justify-center gap-3 text-stone-500">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                    </span>
                                    <span className="font-medium">Typically responds within 30 minutes</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
