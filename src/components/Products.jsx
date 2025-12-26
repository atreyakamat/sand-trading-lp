const products = [
    {
        id: 'sand',
        name: 'Sand (Reti)',
        emoji: '🏖️',
        image: '/images/about-bg.jpg',
        description: 'Premium quality construction sand sourced locally. Perfect for concrete mixing, plastering, and all general construction work.',
        useCases: ['Concrete mixing', 'Plastering work', 'Brick laying', 'Floor filling'],
    },
    {
        id: 'crushed-stone',
        name: 'Crushed Stone',
        emoji: '🪨',
        image: '/images/red-stone.jpg',
        description: 'High-grade crushed stone aggregates in various sizes. Ideal for road construction, foundations, and drainage systems.',
        useCases: ['Road construction', 'Foundation work', 'Drainage systems', 'Landscaping'],
    },
    {
        id: 'red-stone',
        name: 'Red Stone',
        emoji: '🔴',
        image: '/images/crushed-stone.jpg',
        description: 'Natural red stone with excellent durability. Best suited for decorative construction, pathways, and exterior finishes.',
        useCases: ['Decorative walls', 'Pathway construction', 'Exterior finishing', 'Garden borders'],
    },
]

const Products = () => {
    return (
        <section id="products" className="py-20 lg:py-28 bg-gradient-to-b from-sand-50 to-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-sand-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        Our Products
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mb-6">
                        Quality Construction Materials
                    </h2>
                    <p className="text-lg text-stone-600">
                        We supply a comprehensive range of construction materials to meet all your building requirements.
                    </p>
                </div>

                {/* Product Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <div
                            key={product.id}
                            className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        >
                            {/* Product Image */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent"></div>

                                {/* Emoji Badge */}
                                <div className="absolute top-4 right-4 text-4xl bg-white/90 backdrop-blur-sm w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    {product.emoji}
                                </div>

                                {/* Product Name on Image */}
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                                        {product.name}
                                    </h3>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Description */}
                                <p className="text-stone-600 mb-5 leading-relaxed">
                                    {product.description}
                                </p>

                                {/* Use Cases */}
                                <div className="space-y-3">
                                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                                        Applications
                                    </h4>
                                    <ul className="flex flex-wrap gap-2">
                                        {product.useCases.map((useCase) => (
                                            <li
                                                key={useCase}
                                                className="text-xs bg-sand-50 text-stone-700 px-3 py-1.5 rounded-full border border-sand-200 font-medium"
                                            >
                                                {useCase}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Bottom Accent */}
                            <div className="h-1 bg-gradient-to-r from-sand-400 via-amber-400 to-sand-500"></div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <p className="text-stone-600 mb-5 text-lg">Need bulk quantities or custom requirements?</p>
                    <a
                        href="tel:+919449772123"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-stone-900 to-stone-800 hover:from-stone-800 hover:to-stone-700 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                    >
                        <span className="text-2xl">📞</span>
                        Call for Bulk Orders
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Products
