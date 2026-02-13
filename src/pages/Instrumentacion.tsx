import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Instrumentacion: React.FC = () => {
    const { content } = useContent();
    // Fallback since instrumentacion might not be in PageContent explicitly yet
    const items = content.instrumentacion ? [{
        id: 'i1',
        titulo: content.instrumentacion.title,
        descripcion: content.instrumentacion.description,
        imageUrl: content.instrumentacion.imageUrl,
        categoria: 'Instrumentación'
    }] : [
        {
            id: 'i1',
            titulo: 'Sensores de Nivel',
            descripcion: 'Monitoreo en tiempo real de niveles críticos.',
            imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600',
            categoria: 'Sensores'
        }
    ];
    
    return <GridPage title="Instrumentación" items={items} />;
};

export default Instrumentacion;
