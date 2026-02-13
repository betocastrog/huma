import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Aplicaciones: React.FC = () => {
    const { content } = useContent();
    const items = content.aplicaciones ? [{
        id: 'a1',
        titulo: content.aplicaciones.title,
        descripcion: content.aplicaciones.description,
        imageUrl: content.aplicaciones.imageUrl,
        categoria: 'Aplicaciones'
    }] : [
        {
            id: 'a1',
            titulo: 'Plantas de Tratamiento',
            descripcion: 'Optimización de procesos hídricos.',
            imageUrl: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?q=80&w=600',
            categoria: 'Industrial'
        }
    ];
    
    return <GridPage title="Aplicaciones" items={items} />;
};

export default Aplicaciones;
