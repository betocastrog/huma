import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Aplicaciones: React.FC = () => {
    const { content } = useContent();
    return <GridPage title="Aplicaciones" items={content.aplicaciones} />;
};

export default Aplicaciones;
