import React, { useState, useEffect } from 'react';
import { Activity, ChevronLeft, ChevronRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const Inicio: React.FC = () => {
    const { content } = useContent();
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = content.heroImages || [];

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
        <div className="pt-12 md:pt-14">
            {/* Hero Section - IBM Style with Carousel */}
            <section className="relative min-h-[70vh] flex items-center bg-[#161616] overflow-hidden">
                {slides.length > 0 ? (
                    slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                        >
                            <div className="max-w-[1584px] mx-auto px-4 w-full h-full grid lg:grid-cols-2 gap-12 items-center relative z-20 py-20">
                                <div className={`transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                                    <p className="text-[#009d9a] font-bold mb-4 uppercase tracking-[0.3em] text-[10px] flex items-center gap-2">
                                        <span className="w-8 h-[1px] bg-[#009d9a]"></span>
                                        {slide.title || 'Sistemas de Infraestructura'}
                                    </p>
                                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-10">
                                        {slide.description.split(',').map((part, i) => (
                                            <span key={i} className="block">{part.trim()}</span>
                                        ))}
                                    </h1>
                                    <div className="flex flex-wrap gap-0">
                                        <button className="bg-[#0f62fe] text-white px-10 py-5 font-medium hover:bg-[#0043ce] transition-all flex items-center gap-4 text-sm uppercase tracking-widest group">
                                            Explorar Soluciones <span className="group-hover:translate-x-2 transition-transform text-xl">→</span>
                                        </button>
                                        <button className="border border-[#393939] text-white px-10 py-5 font-medium hover:bg-white hover:text-[#161616] transition-all text-sm uppercase tracking-widest">
                                            Contactar Expertos
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Background Image */}
                            <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full opacity-30 lg:opacity-60">
                                <img
                                    src={slide.url}
                                    alt={slide.title}
                                    className="w-full h-full object-cover grayscale brightness-50"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#161616] via-[#161616]/80 to-transparent" />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="max-w-[1584px] mx-auto px-4 w-full text-white text-center">
                        No hay imágenes configuradas para el carrusel.
                    </div>
                )}

                {/* Controls */}
                {slides.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                        >
                            <ChevronLeft size={32} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                        >
                            <ChevronRight size={32} />
                        </button>
                        
                        {/* Indicators */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentSlide(i)}
                                    className={`w-12 h-1 transition-all ${i === currentSlide ? 'bg-[#0f62fe]' : 'bg-gray-500 hover:bg-gray-400'}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </section>

            {/* Clientes Section - remains same as before but using context data if available */}
            {/* Note: In this version we'll keep the mock clients or adapt them if they were in context */}
            <section className="py-24 bg-white border-b border-[#e0e0e0] overflow-hidden">
                <div className="max-w-[1584px] mx-auto px-4 mb-16 flex items-end justify-between border-b border-[#f4f4f4] pb-8">
                    <h2 className="text-3xl md:text-4xl font-light text-[#161616]">Nuestros Clientes</h2>
                    <span className="text-[10px] font-bold text-[#d12771] uppercase tracking-[0.2em] mb-1">Verificación Industrial Activa</span>
                </div>

                <div className="relative group">
                    <div className="flex animate-scroll whitespace-nowrap">
                        {/* Mock data for visualization since Inicio.tsx originally used siteData.sections.inicio.clientes */}
                        {Array.from({ length: 12 }).map((_, index) => (
                            <div
                                key={index}
                                className="inline-flex items-center justify-center bg-white px-12 h-32 border-r border-[#e0e0e0] grayscale hover:grayscale-0 transition-all min-w-[250px]"
                            >
                                <span className="text-[#161616] font-bold uppercase tracking-tighter text-lg italic">
                                    CLIENTE {index + 1}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 bg-[#161616]">
                <div className="max-w-[1584px] mx-auto px-4">
                    <div className="bg-[#262626] p-12 md:p-24 border-l-8 border-[#d12771] relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 text-[#393939]">
                            <Activity size={120} strokeWidth={0.5} />
                        </div>
                        <p className="text-2xl md:text-4xl font-light text-white leading-tight italic relative z-10">
                            "Transformando la infraestructura de administración del agua a través de la integración precisa de datos y la automatización inteligente para un futuro industrial sostenible."
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Inicio;
