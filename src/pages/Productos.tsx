import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Productos: React.FC = () => {
    const { content } = useContent();
    const items = content.productos ? [{
        id: 'p1',
        titulo: content.productos.title,
        descripcion: content.productos.description,
        imageUrl: content.productos.imageUrl,
        categoria: 'Productos'
    }] : [];
    
    return <GridPage title="Productos" items={items} />;
};

export default Productos;
