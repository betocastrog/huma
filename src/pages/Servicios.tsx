import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Servicios: React.FC = () => {
    const { content } = useContent();
    return <GridPage title="Servicios" items={content.servicios} />;
};

export default Servicios;
