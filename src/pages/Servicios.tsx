import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Servicios: React.FC = () => {
    const { content } = useContent();
    // Wrap the single service object into an array for GridPage
    const items = content.servicios ? [{
        id: 's1',
        titulo: content.servicios.title,
        descripcion: content.servicios.description,
        imageUrl: content.servicios.imageUrl,
        categoria: 'Servicios'
    }] : [];
    
    return <GridPage title="Servicios" items={items} />;
};

export default Servicios;
