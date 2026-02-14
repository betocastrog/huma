import React from 'react';
import { useContent } from '../context/ContentContext';
import GridPage from './GridPage';

const Instrumentacion: React.FC = () => {
    const { content } = useContent();
    return <GridPage title="Instrumentación" items={content.instrumentacion} />;
};

export default Instrumentacion;
