import { MapPin, Navigation, Truck } from 'lucide-react'

const ServiceArea = () => {
    const areasServed = [
        'Balkur',
        'Idagunji',
        'Honnavar',
        'Kumta',
        'Bhatkal',
        'Karwar',
        'Ankola',
        'Sirsi',
    ]

    return (
        <section id="service-area" className="py-20 lg:py-28 bg-white relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-sand-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div>
                        <span className="inline-flex items-center gap-2 bg-sand-100 text-sand-700 font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-6">
                            <Navigation className="w-4 h-4" />
                            Service Area
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 leading-tight">
                            Serving Balkur &
                            <span className="text-transparent bg-gradient-to-r from-sand-600 to-amber-600 bg-clip-text"> Surrounding Regions</span>
                        </h2>
                        <p className="text-lg text-stone-600 mb-10 leading-relaxed">
                            Based in <strong className="text-stone-800">Idagunji, Balkur</strong>, we proudly serve
                            construction projects across Karnataka's coastal regions. Our strategic location
                            enables quick and efficient delivery to nearby towns and construction sites.
                        </p>

                        {/* Key Location */}
                        <div className="flex items-start gap-5 bg-gradient-to-r from-sand-50 to-amber-50 border border-sand-200 rounded-3xl p-8 mb-8 shadow-lg shadow-sand-100">
                            <div className="w-16 h-16 bg-gradient-to-br from-sand-400 to-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                <MapPin className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-stone-900 text-xl mb-2">Our Base Location</h3>
                                <p className="text-stone-600 text-lg">
                                    Idagunji, Balkur<br />
                                    Uttara Kannada District<br />
                                    <span className="text-sand-600 font-medium">Karnataka, India</span>
                                </p>
                            </div>
                        </div>

                        {/* Delivery Note */}
                        <div className="flex items-center gap-3 text-stone-500">
                            <Truck className="w-5 h-5 text-sand-500" />
                            <span className="text-sm font-medium">Delivery available to all mentioned areas. Contact us for locations not listed.</span>
                        </div>
                    </div>

                    {/* Right - Areas Grid */}
                    <div className="relative">
                        {/* Decorative Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-sand-200 to-amber-100 rounded-[2rem] transform rotate-3 shadow-xl"></div>

                        <div className="relative bg-white rounded-[2rem] shadow-2xl p-10">
                            <h3 className="text-2xl font-bold text-stone-900 mb-8 text-center">
                                Areas We Serve in Karnataka
                            </h3>

                            <div className="grid grid-cols-2 gap-4">
                                {areasServed.map((area, index) => (
                                    <div
                                        key={area}
                                        className="group flex items-center gap-4 bg-gradient-to-r from-sand-50 to-transparent hover:from-sand-100 hover:to-sand-50 border border-sand-100 hover:border-sand-300 rounded-2xl px-5 py-4 transition-all duration-300 hover:shadow-lg hover:-translate-x-1 cursor-default"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <div className="w-3 h-3 bg-gradient-to-br from-sand-400 to-amber-500 rounded-full group-hover:scale-150 transition-transform duration-300 shadow-sm"></div>
                                        <span className="font-semibold text-stone-700 group-hover:text-stone-900 transition-colors">{area}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Karnataka Focus Tag */}
                            <div className="mt-10 text-center">
                                <span className="inline-flex items-center gap-3 bg-gradient-to-r from-stone-900 to-stone-800 text-white text-sm font-bold px-6 py-3 rounded-full shadow-lg">
                                    <span className="relative flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400"></span>
                                    </span>
                                    Karnataka-Focused Operations
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceArea
