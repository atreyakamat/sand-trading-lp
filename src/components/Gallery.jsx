import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react'

const galleryImages = [
    { src: '/images/gallery-1.jpg', alt: 'Sand materials at site' },
    { src: '/images/gallery-2.jpg', alt: 'Crushed stone pile' },
    { src: '/images/gallery-3.jpg', alt: 'Construction site delivery' },
    { src: '/images/gallery-4.jpg', alt: 'Quality materials' },
    { src: '/images/gallery-5.jpg', alt: 'Sand loading' },
    { src: '/images/gallery-6.jpg', alt: 'Stone aggregates' },
    { src: '/images/gallery-7.jpg', alt: 'Material storage' },
    { src: '/images/gallery-8.jpg', alt: 'Delivery truck' },
]

const Gallery = () => {
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    const openLightbox = (index) => {
        setCurrentIndex(index)
        setLightboxOpen(true)
    }

    const closeLightbox = () => {
        setLightboxOpen(false)
    }

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
    }

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
    }

    return (
        <section id="gallery" className="py-20 lg:py-28 bg-stone-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 text-sand-400 font-semibold text-sm uppercase tracking-wider mb-4">
                        <Images className="w-4 h-4" />
                        Our Work
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        See Our Materials & Operations
                    </h2>
                    <p className="text-lg text-stone-400">
                        Take a look at the quality materials we supply and our operations on the ground.
                    </p>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {galleryImages.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => openLightbox(index)}
                            className="group relative aspect-square overflow-hidden rounded-2xl focus:outline-none focus:ring-4 focus:ring-sand-400/50"
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/40 transition-colors duration-300 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/0 group-hover:bg-white rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-all duration-300">
                                    <svg className="w-6 h-6 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    {/* Previous Button */}
                    <button
                        onClick={goToPrevious}
                        className="absolute left-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <ChevronLeft className="w-10 h-10" />
                    </button>

                    {/* Image */}
                    <img
                        src={galleryImages[currentIndex].src}
                        alt={galleryImages[currentIndex].alt}
                        className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
                    />

                    {/* Next Button */}
                    <button
                        onClick={goToNext}
                        className="absolute right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                    >
                        <ChevronRight className="w-10 h-10" />
                    </button>

                    {/* Counter */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm">
                        {currentIndex + 1} / {galleryImages.length}
                    </div>
                </div>
            )}
        </section>
    )
}

export default Gallery
