import React, { useState, useEffect, useCallback, useRef } from 'react';

const slides = [
    {
        image: "https://kalles-5.myshopify.com/cdn/shop/files/slider-01.jpg?v=1717405801&width=1800",
        subtitle: "SUMMER 2025",
        title: "New Arrival Collection",
        btnText: "Explore Now",
        position: "left"
    },
    {
        image: "https://kalles-5.myshopify.com/cdn/shop/files/slide2.webp?v=1731485447&width=1800",
        subtitle: "NEW SEASON",
        title: "Lookbook Collection",
        btnText: "Explore Now",
        position: "left"
    },
    {
        image: "https://kalles-5.myshopify.com/cdn/shop/files/slide3.webp?v=1731485381&width=1800",
        subtitle: "SUMMER SALE",
        title: "Save up to 70%",
        btnText: "Explore Now",
        position: "right"
    }
];

const Section1 = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const startX = useRef(0);

    const handleNext = useCallback(() => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, []);

    const handlePrev = useCallback(() => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [handleNext]);

    const handleDotClick = (index) => {
        setCurrentSlide(index);
    };

    const handleDragStart = (e) => {
        setIsDragging(true);
        startX.current = e.pageX || e.touches[0].pageX;
    };

    const handleDragEnd = (e) => {
        if (!isDragging) return;
        const endX = e.pageX || (e.changedTouches ? e.changedTouches[0].pageX : e.pageX);
        const distance = startX.current - endX;

        if (Math.abs(distance) > 10) {
            // If it's a real drag, prevent any clicks on children
            e.stopPropagation();
        }

        if (distance > 50) {
            handleNext();
        } else if (distance < -50) {
            handlePrev();
        }
        setIsDragging(false);
    };

    return (
        <>
            <style>
                {`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up {
                    opacity: 0;
                    animation: slideUp 0.8s ease-out forwards;
                }
  d c              .delay-200 { animation-delay: 0.2s; }
                .delay-400 { animation-delay: 0.4s; }
                .delay-600 { animation-delay: 0.6s; }
                `}
            </style>
            <section
                className=" relative w-full h-[60vh] md:h-[95vh] overflow-hidden bg-[#f5f5f5] cursor-grab active:cursor-grabbing select-none"
                onMouseDown={handleDragStart}
                onMouseUp={handleDragEnd}
                onMouseLeave={() => setIsDragging(false)}
                onTouchStart={handleDragStart}
                onTouchEnd={handleDragEnd}
            >
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 w-full h-full flex items-center bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                            }`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className={`w-full max-w-[600px] px-[5%] md:px-[10%] z-20 ${slide.position === 'right' ? 'ml-auto text-right' : 'mr-auto text-left'
                            }`}>
                            <p className={`text-base md:text-xl font-medium uppercase tracking-[2px] mb-2 text-[#333] ${index === currentSlide ? 'animate-slide-up delay-200' : ''
                                }`}>
                                {slide.subtitle}
                            </p>
                            <h1 className={`text-4xl md:text-7xl font-bold mb-5 text-[#1a1a1a] leading-tight ${index === currentSlide ? 'animate-slide-up delay-400' : ''
                                }`}>
                                {slide.title}
                            </h1>
                            <div className={`${index === currentSlide ? 'animate-slide-up delay-600' : ''}`}>
                                <button className="px-9 py-3 bg-[#222] text-white rounded-full text-base font-semibold hover:bg-[#43D1F0] transition-colors duration-300">
                                    {slide.btnText}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Pagination Dots */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 z-50">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${index === currentSlide ? 'bg-[#222]' : 'bg-black/30'
                                }`}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDotClick(index);
                            }}
                        ></button>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Section1;
