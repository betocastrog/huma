import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import DynamicGrid from '../components/DynamicGrid';

const Inicio: React.FC = () => {
    const { content } = useContent();
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = content.heroImages || [];
    const clients = content.clients || [];

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="pt-16 md:pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[85vh] md:min-h-[70vh] flex items-center bg-[#161616] overflow-hidden">
                {slides.length > 0 ? (
                    slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                        >
                            <div className="max-w-[1584px] mx-auto px-4 w-full h-full flex items-center relative z-20 py-20">
                                <div className={`max-w-2xl transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                                    <p className="text-[#009d9a] font-bold mb-4 uppercase tracking-[0.3em] text-[10px] flex items-center gap-2">
                                        <span className="w-8 h-[1px] bg-[#009d9a]"></span>
                                        {slide.title || 'Sistemas de Infraestructura'}
                                    </p>
                                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-light text-white leading-[1.1] mb-10">
                                        {slide.description.split(',').map((part, i) => (
                                            <span key={i} className="block">{part.trim()}</span>
                                        ))}
                                    </h1>
                                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-0">
                                        <button className="bg-[#0f62fe] text-white px-8 md:px-10 py-4 md:py-5 font-medium hover:bg-[#0043ce] transition-all flex items-center justify-center gap-4 text-xs md:text-sm uppercase tracking-widest group">
                                            Explorar Soluciones <span className="group-hover:translate-x-2 transition-transform text-xl">→</span>
                                        </button>
                                        <button className="border border-[#393939] text-white px-8 md:px-10 py-4 md:py-5 font-medium hover:bg-white hover:text-[#161616] transition-all text-xs md:text-sm uppercase tracking-widest">
                                            Contactar Expertos
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute top-0 right-0 w-full h-full opacity-30 lg:opacity-60">
                                <img
                                    src={slide.url}
                                    alt={slide.title}
                                    className="w-full h-full object-cover grayscale brightness-50"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#161616] via-[#161616]/70 to-transparent lg:to-transparent" />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="max-w-[1584px] mx-auto px-4 w-full text-white text-center">
                        No hay imágenes configuradas para el carrusel.
                    </div>
                )}

                {slides.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                        >
                            <ChevronLeft size={32} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                        >
                            <ChevronRight size={32} />
                        </button>
                        <div className="absolute bottom-8 left-0 w-full z-30 flex justify-center gap-2">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentSlide(i)}
                                    className={`w-8 sm:w-12 h-1 transition-all ${i === currentSlide ? 'bg-[#0f62fe]' : 'bg-gray-500 hover:bg-gray-400'}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </section>

            {/* Client Logo Carousel */}
            <section className="py-16 md:py-24 bg-white border-b border-[#e0e0e0] overflow-hidden">
                <div className="max-w-[1584px] mx-auto px-4 mb-10 md:mb-16 flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-[#f4f4f4] pb-8 gap-4">
                    <h2 className="text-3xl md:text-4xl font-light text-[#161616]">Nuestros Clientes</h2>
                    <span className="text-[10px] font-bold text-[#d12771] uppercase tracking-[0.2em] mb-1">Verificación Industrial Activa</span>
                </div>

                <div className="relative group overflow-hidden">
                    <div className="flex animate-scroll whitespace-nowrap">
                        {[...clients, ...clients].map((cliente, index) => (
                            <div
                                key={index}
                                className="inline-flex items-center justify-center bg-white px-8 md:px-12 h-24 md:h-32 border-r border-[#e0e0e0] grayscale hover:grayscale-0 transition-all min-w-[180px] md:min-w-[250px]"
                            >
                                <img
                                    src={cliente.logoUrl}
                                    alt={cliente.name}
                                    className="h-10 md:h-16 w-auto object-contain max-w-[140px] md:max-w-[180px]"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Sections */}
            <DynamicGrid sectionKey="servicios" items={content.servicios} limit={3} />
            <DynamicGrid sectionKey="productos" items={content.productos} limit={3} />

            {/* Industrial Quote Section */}
            <section className="py-20 md:py-32 bg-[#161616]">
                <div className="max-w-[1584px] mx-auto px-4">
                    <div className="bg-[#262626] p-8 md:p-24 border-l-4 md:border-l-8 border-[#d12771] relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 md:p-8 text-[#393939] opacity-30 md:opacity-100">
                            <Activity size={80} className="md:w-[120px] md:h-[120px]" strokeWidth={0.5} />
                        </div>
                        <p className="text-xl md:text-4xl font-light text-white leading-tight italic relative z-10">
                            "Transformando la infraestructura de administración del agua a través de la integración precisa de datos y la automatización inteligente para un futuro industrial sostenible."
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Inicio;
