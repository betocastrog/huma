import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Productos: React.FC = () => {
    const { content } = useContent();
    return <GridPage title="Productos" items={content.productos} />;
};

export default Productos;
