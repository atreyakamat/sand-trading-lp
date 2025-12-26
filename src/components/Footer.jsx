import { Phone, MapPin, Heart } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-gradient-to-b from-stone-900 to-stone-950 text-white pt-16 pb-8 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-sand-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-sand-300 to-amber-400 bg-clip-text text-transparent">
                            Sara Sand Balkur
                        </h3>
                        <p className="text-sand-400 text-sm font-medium mb-4">
                            Gaja Crushed Stone & Red Stone
                        </p>
                        <p className="text-stone-400 leading-relaxed max-w-md">
                            Your trusted partner for quality construction materials in Karnataka.
                            Building trust, one delivery at a time.
                        </p>
                    </div>

                    {/* Quick Contact */}
                    <div>
                        <h4 className="font-bold mb-6 text-lg text-white">Quick Contact</h4>
                        <div className="space-y-4">
                            <a
                                href="tel:+919449772123"
                                className="flex items-center gap-3 text-stone-400 hover:text-sand-400 transition-colors duration-300 group"
                            >
                                <Phone className="w-5 h-5 group-hover:animate-bounce" />
                                <span className="font-medium">+91 94497 72123</span>
                            </a>
                            <div className="flex items-start gap-3 text-stone-400">
                                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <span>Idagunji, Balkur<br />Karnataka, India</span>
                            </div>
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="font-bold mb-6 text-lg text-white">Our Materials</h4>
                        <ul className="space-y-3 text-stone-400">
                            <li className="flex items-center gap-2 hover:text-sand-400 transition-colors cursor-default">
                                <span className="w-1.5 h-1.5 bg-sand-500 rounded-full"></span>
                                Sand (Reti)
                            </li>
                            <li className="flex items-center gap-2 hover:text-stone-300 transition-colors cursor-default">
                                <span className="w-1.5 h-1.5 bg-stone-500 rounded-full"></span>
                                Crushed Stone
                            </li>
                            <li className="flex items-center gap-2 hover:text-red-400 transition-colors cursor-default">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                                Red Stone
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-stone-800 pt-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-stone-500 text-sm flex items-center gap-2">
                            © {currentYear} Sara Sand Balkur (Reti). Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Karnataka
                        </p>
                        <p className="text-stone-600 text-xs">
                            Sand supplier in Balkur • Construction materials Karnataka
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
