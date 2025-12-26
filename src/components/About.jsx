import { Shield, Truck, Award, Users } from 'lucide-react'

const About = () => {
    const features = [
        { icon: Shield, label: 'Quality Assured', color: 'from-green-400 to-emerald-500' },
        { icon: Truck, label: 'Timely Delivery', color: 'from-blue-400 to-cyan-500' },
        { icon: Award, label: 'Trusted Since Years', color: 'from-amber-400 to-orange-500' },
        { icon: Users, label: 'Direct Contact', color: 'from-purple-400 to-pink-500' },
    ]

    return (
        <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sand-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left - Image */}
                    <div className="relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="/images/about-bg.jpg"
                                alt="Our sand and stone operations"
                                className="w-full h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent"></div>
                        </div>

                        {/* Floating Stats Card */}
                        <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-6 border border-sand-100">
                            <div className="text-4xl font-bold text-sand-600 mb-1">10+</div>
                            <div className="text-stone-500 text-sm font-medium">Years of Trust</div>
                        </div>

                        {/* Decorative Element */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-sand-400 to-amber-400 rounded-2xl -z-10"></div>
                    </div>

                    {/* Right - Content */}
                    <div>
                        {/* Section Label */}
                        <span className="inline-block text-sand-600 font-semibold text-sm uppercase tracking-wider mb-4">
                            About Us
                        </span>

                        {/* Heading */}
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mb-8 leading-tight">
                            Your Trusted Local Partner for
                            <span className="text-transparent bg-gradient-to-r from-sand-600 to-amber-600 bg-clip-text"> Construction Materials</span>
                        </h2>

                        {/* Description */}
                        <p className="text-lg text-stone-600 leading-relaxed mb-6">
                            <strong className="text-stone-800">Sara Sand Balkur (Reti)</strong> is a locally trusted sand and stone trading agency
                            serving Balkur and nearby regions of Karnataka. We supply high-quality construction materials
                            with complete transparency, reliability, and timely delivery.
                        </p>
                        <p className="text-lg text-stone-600 leading-relaxed mb-8">
                            Our secondary brand, <strong className="text-stone-800">Gaja Crushed Stone & Red Stone</strong>, ensures you get
                            the best materials for foundations, roadwork, and all construction needs.
                        </p>

                        {/* Feature Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {features.map(({ icon: Icon, label, color }) => (
                                <div
                                    key={label}
                                    className="group flex items-center gap-4 bg-stone-50 hover:bg-white border border-stone-100 hover:border-sand-200 px-5 py-4 rounded-2xl transition-all duration-300 hover:shadow-lg"
                                >
                                    <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="font-semibold text-stone-700">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Trust Stats */}
                <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 bg-gradient-to-r from-stone-900 to-stone-800 rounded-3xl p-8 lg:p-12">
                    {[
                        { value: '10+', label: 'Years Experience' },
                        { value: '500+', label: 'Projects Served' },
                        { value: '100%', label: 'Quality Materials' },
                        { value: '24/7', label: 'Support Available' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-gradient-to-r from-sand-300 to-amber-400 bg-clip-text mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-stone-400 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default About
