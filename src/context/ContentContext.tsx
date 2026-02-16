import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// --- Interfaces ---

export interface NavItem {
    id: string;
    name: string;
    path: string;
}

export interface BrandSettings {
    name: string;
    logoUrl: string;
}

export interface SectionContent {
    title: string;
    description: string;
    imageUrl: string;
}

export interface HeroImage {
    id: string;
    url: string;
    title: string;
    description: string;
}

export interface GridItem {
    id: string;
    titulo: string;
    descripcion: string;
    imageUrl: string;
    categoria: string;
}

export interface Client {
    id: string;
    name: string;
    logoUrl: string;
}

export interface ContactSettings {
    title: string;
    description: string;
    direccion: string;
    telefono: string;
    email: string;
}

export interface PageContent {
    brand: BrandSettings;
    navigation: NavItem[];
    heroImages: HeroImage[];
    clients: Client[];
    nosotros: SectionContent & { historia: string; mision: string; vision: string; valores: string[] };
    servicios: GridItem[];
    productos: GridItem[];
    instrumentacion: GridItem[];
    aplicaciones: GridItem[];
    contacto: ContactSettings;
}

// --- Default State ---

const defaultContent: PageContent = {
    brand: {
        name: "Huma Automatización",
        logoUrl: "/logo.svg"
    },
    navigation: [
        { id: '1', name: 'Inicio', path: '/' },
        { id: '2', name: 'Nosotros', path: '/nosotros' },
        { id: '3', name: 'Servicios', path: '/servicios' },
        { id: '4', name: 'Productos', path: '/productos' },
        { id: '5', name: 'Instrumentación', path: '/instrumentacion' },
        { id: '6', name: 'Aplicaciones', path: '/aplicaciones' },
        { id: '7', name: 'Contacto', path: '/contacto' }
    ],
    heroImages: [
        {
            id: 'h1',
            url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
            title: 'Sistemas de Infraestructura',
            description: 'Control y Eficiencia en cada Gota'
        },
        {
            id: 'h2',
            url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop',
            title: 'Soluciones Tecnológicas',
            description: 'Innovación en Automatización Hídrica'
        }
    ],
    clients: [
        { id: 'c1', name: 'Cliente 1', logoUrl: 'https://placehold.co/200x100/ffffff/161616?text=Cliente+1' },
        { id: 'c2', name: 'Cliente 2', logoUrl: 'https://placehold.co/200x100/ffffff/161616?text=Cliente+2' },
        { id: 'c3', name: 'Cliente 3', logoUrl: 'https://placehold.co/200x100/ffffff/161616?text=Cliente+3' },
        { id: 'c4', name: 'Cliente 4', logoUrl: 'https://placehold.co/200x100/ffffff/161616?text=Cliente+4' },
        { id: 'c5', name: 'Cliente 5', logoUrl: 'https://placehold.co/200x100/ffffff/161616?text=Cliente+5' },
        { id: 'c6', name: 'Cliente 6', logoUrl: 'https://placehold.co/200x100/ffffff/161616?text=Cliente+6' }
    ],
    nosotros: {
        title: "Nuestra misión es transformar la administración del agua con ingeniería de precisión.",
        description: "Expertos en control hídrico desde 1993, integrando las mejores marcas tecnológicas del mercado.",
        imageUrl: "https://placehold.co/800x600/005b96/ffffff?text=Nosotros",
        historia: "Brindar la llave a las mejores soluciones tecnológicas de control y medición.",
        mision: "Proveer soluciones integrales en automatización para el sector hídrico.",
        vision: "Ser líderes nacionales en tecnología de control de agua.",
        valores: ['Pasión', 'Calidad', 'Innovación']
    },
    servicios: [
        { id: 's1', titulo: 'Asesoría Técnica', descripcion: 'Consultoría especializada en sistemas de agua.', imageUrl: 'https://images.unsplash.com/photo-1454165833767-1316b321603b?q=80&w=600', categoria: 'Consultoría' }
    ],
    productos: [
        { id: 'p1', titulo: 'Válvulas de Control', descripcion: 'Alta precisión en flujo.', imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=600', categoria: 'Hardware' }
    ],
    instrumentacion: [
        { id: 'i1', titulo: 'Sensores de Nivel', descripcion: 'Monitoreo en tiempo real de niveles críticos.', imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600', categoria: 'Sensores' }
    ],
    aplicaciones: [
        { id: 'a1', titulo: 'Plantas de Tratamiento', descripcion: 'Optimización de procesos hídricos.', imageUrl: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?q=80&w=600', categoria: 'Industrial' }
    ],
    contacto: {
        title: "Estamos listos para optimizar su infraestructura.",
        description: "Estamos listos para atender tus necesidades.",
        direccion: "Blvd. Río Fuerte No. 2425, Los Mochis",
        telefono: "(668) 123 0326",
        email: "contacto@huma.mx"
    }
};

interface ContentContextType {
    content: PageContent;
    updateSection: (sectionKey: keyof PageContent, data: any) => void;
    updateBrand: (data: Partial<BrandSettings>) => void;
    updateNavigation: (newNav: NavItem[]) => void;
    updateHeroImages: (images: HeroImage[]) => void;
    updateGridItems: (section: 'servicios' | 'productos' | 'instrumentacion' | 'aplicaciones', items: GridItem[]) => void;
    updateClients: (clients: Client[]) => void;
    resetContent: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [content, setContent] = useState<PageContent>(() => {
        try {
            const savedContent = localStorage.getItem('huma_site_content_v4');
            return savedContent ? JSON.parse(savedContent) : defaultContent;
        } catch (error) {
            return defaultContent;
        }
    });

    useEffect(() => {
        localStorage.setItem('huma_site_content_v4', JSON.stringify(content));
    }, [content]);

    const updateSection = (sectionKey: keyof PageContent, data: any) => {
        setContent(prev => ({
            ...prev,
            [sectionKey]: { ...(prev[sectionKey] as object), ...data }
        }));
    };

    const updateBrand = (data: Partial<BrandSettings>) => {
        setContent(prev => ({
            ...prev,
            brand: { ...prev.brand, ...data }
        }));
    };

    const updateNavigation = (newNav: NavItem[]) => {
        setContent(prev => ({
            ...prev,
            navigation: newNav
        }));
    };

    const updateHeroImages = (images: HeroImage[]) => {
        setContent(prev => ({
            ...prev,
            heroImages: images
        }));
    };

    const updateGridItems = (section: 'servicios' | 'productos' | 'instrumentacion' | 'aplicaciones', items: GridItem[]) => {
        setContent(prev => ({
            ...prev,
            [section]: items
        }));
    };

    const updateClients = (clients: Client[]) => {
        setContent(prev => ({
            ...prev,
            clients: clients
        }));
    };

    const resetContent = () => {
        if (confirm("¿Estás seguro de restaurar todos los valores por defecto?")) {
            setContent(defaultContent);
        }
    };

    return (
        <ContentContext.Provider value={{ content, updateSection, updateBrand, updateNavigation, updateHeroImages, updateGridItems, updateClients, resetContent }}>
            {children}
        </ContentContext.Provider>
    );
};

export const useContent = () => {
    const context = useContext(ContentContext);
    if (!context) throw new Error('useContent must be used within a ContentProvider');
    return context;
};
