import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent, PageContent } from '../context/ContentContext';

interface DynamicGridProps {
    sectionKey: keyof PageContent;
    items?: any[];
    limit?: number;
}

const DynamicGrid: React.FC<DynamicGridProps> = ({ sectionKey, items = [], limit }) => {
    const { content } = useContent();
    const sectionData = content[sectionKey];

    if (!sectionData || Array.isArray(sectionData)) return null;

    const displayItems = limit ? items.slice(0, limit) : items;

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-[#0f62fe] font-semibold tracking-wider uppercase text-sm mb-2 block">
                        {String(sectionKey)}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 capitalize">
                        {(sectionData as any).title}
                    </h2>
                    <div className="w-24 h-1 bg-[#0f62fe] mx-auto rounded-full mb-6"></div>
                    <p className="text-xl text-gray-600">
                        {(sectionData as any).description}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayItems.length > 0 ? (
                        displayItems.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100"
                            >
                                <div className="h-48 overflow-hidden bg-gray-200 relative">
                                    <img
                                        src={item.imageUrl || `https://placehold.co/600x400/005b96/ffffff?text=${encodeURIComponent(item.titulo || item.title)}`}
                                        alt={item.titulo || item.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0f62fe] transition-colors">
                                        {item.titulo || item.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                                        {item.descripcion || item.description || item.desc}
                                    </p>
                                    <Link
                                        to={`/${String(sectionKey)}`}
                                        className="inline-flex items-center text-[#0f62fe] font-semibold hover:text-[#0043ce] transition-colors text-sm uppercase tracking-wide"
                                    >
                                        Ver Detalle <ArrowRight size={16} className="ml-2" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-10">
                            {(sectionData as any).imageUrl && (
                                <img
                                    src={(sectionData as any).imageUrl}
                                    alt={(sectionData as any).title}
                                    className="mx-auto rounded-lg shadow-lg max-h-64 object-cover mb-4"
                                />
                            )}
                            <p className="text-gray-500">Contenido en construcción...</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default DynamicGrid;
