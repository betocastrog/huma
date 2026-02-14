import React from 'react';
import { useContent } from '../context/ContentContext';

const Contacto: React.FC = () => {
    const { content } = useContent();
    const { contacto } = content;

    return (
        <div className="pt-12 md:pt-14 bg-white min-h-screen">
            <header className="bg-[#f4f4f4] py-16 md:py-24 border-b border-[#e0e0e0]">
                <div className="max-w-[1584px] mx-auto px-4">
                    <p className="text-[#0F62FE] font-medium mb-2 text-sm uppercase tracking-widest">Contacto</p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#161616]">
                        {contacto.title}
                    </h1>
                </div>
            </header>

            <main className="max-w-[1584px] mx-auto flex flex-col lg:flex-row">
                <div className="lg:w-1/2 p-4 md:p-16 lg:p-24 border-r border-[#e0e0e0] bg-white">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-[#161616] mb-12">Información Corporativa</h2>
                    <div className="space-y-16">
                        <div className="group">
                            <h3 className="text-xs font-bold text-[#525252] uppercase mb-4 tracking-widest group-hover:text-[#0F62FE] transition-colors">Nuestro Objetivo</h3>
                            <p className="text-2xl font-light text-[#161616] leading-tight mb-8">
                                {contacto.description}
                            </p>
                        </div>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Dirección</h3>
                                <p className="text-xl font-light">{contacto.direccion}</p>
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Teléfono</h3>
                                <p className="text-xl font-light">{contacto.telefono}</p>
                            </div>
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email</h3>
                                <p className="text-xl font-light">{contacto.email}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 p-4 md:p-16 lg:p-24 bg-[#f4f4f4]">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-[#161616] mb-12">Solicitar Asistencia Técnica</h2>
                    <form className="space-y-8">
                        <div>
                            <label className="block text-xs font-bold text-[#525252] uppercase mb-2">Nombre completo</label>
                            <input type="text" className="w-full bg-white border-b-2 border-[#e0e0e0] focus:border-[#0F62FE] p-4 outline-none transition-colors text-lg font-light" placeholder="Escribe tu nombre..." />
                        </div>
                        <button className="w-full bg-[#161616] text-white p-5 font-medium hover:bg-[#393939] active:bg-[#0F62FE] transition-all flex justify-between items-center group">
                            <span className="uppercase tracking-widest text-sm font-bold">Enviar Requerimiento</span>
                            <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default Contacto;
