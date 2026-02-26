import React, { useState } from 'react';
import { useContent, GridItem, Client } from '../../context/ContentContext';
import MediaEditor from '../../components/Admin/MediaEditor';
import { LogOut, RotateCcw, Monitor, LayoutDashboard, Menu as MenuIcon, Image as ImageIcon, Plus, Trash2, Edit, Info, Briefcase, Box, Activity, Layers, Mail, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Tab = 'hero' | 'nosotros' | 'servicios' | 'productos' | 'instrumentacion' | 'aplicaciones' | 'contacto' | 'brand' | 'navigation' | 'clients';

const Dashboard = () => {
    const { content, updateSection, updateBrand, updateNavigation, updateHeroImages, updateGridItems, updateClients, resetContent } = useContent();
    const navigate = useNavigate();

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    const [activeTab, setActiveTab] = useState<Tab>('hero');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'huma2026') setIsAuthenticated(true);
    };

    const handleGridItemChange = (section: 'servicios' | 'productos' | 'instrumentacion' | 'aplicaciones', id: string, field: keyof GridItem, value: string) => {
        const newItems = content[section].map(item => item.id === id ? { ...item, [field]: value } : item);
        updateGridItems(section, newItems);
    };

    const addGridItem = (section: 'servicios' | 'productos' | 'instrumentacion' | 'aplicaciones') => {
        const newItem = { id: Math.random().toString(36).substr(2, 9), titulo: 'Nuevo', descripcion: '', imageUrl: '', categoria: '' };
        updateGridItems(section, [...content[section], newItem]);
    };

    const deleteGridItem = (section: 'servicios' | 'productos' | 'instrumentacion' | 'aplicaciones', id: string) => {
        if (confirm('¿Eliminar?')) updateGridItems(section, content[section].filter(i => i.id !== id));
    };

    const handleClientChange = (id: string, field: keyof Client, value: string) => {
        const newClients = content.clients.map(c => c.id === id ? { ...c, [field]: value } : c);
        updateClients(newClients);
    };

    if (!isAuthenticated) return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
                <div className="w-16 h-16 bg-[#0f62fe] rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">H</div>
                <h2 className="text-2xl font-bold mb-6">CMS Huma 2.0</h2>
                <form onSubmit={handleLogin} className="space-y-4">
                    <input type="password" placeholder="Contraseña" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#0f62fe] outline-none" value={password} onChange={e => setPassword(e.target.value)} autoFocus />
                    <button type="submit" className="w-full py-3 bg-[#0f62fe] text-white rounded-xl hover:bg-[#0043ce] transition-all font-bold">Entrar</button>
                </form>
                <button onClick={() => navigate('/')} className="mt-6 text-sm text-gray-400 hover:text-gray-600">Volver al sitio</button>
            </div>
        </div>
    );

    const SidebarButton = ({ tab, icon: Icon, label }: { tab: Tab, icon: any, label: string }) => (
        <button onClick={() => setActiveTab(tab)} className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all ${activeTab === tab ? 'bg-[#0f62fe] text-white shadow-lg scale-105' : 'bg-white text-gray-600 hover:bg-gray-50 border border-transparent'}`}>
            <Icon size={20} /> <span className="font-medium">{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white border-b sticky top-0 z-40 px-6 py-4 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-3"><LayoutDashboard className="text-[#0f62fe]" /><h1 className="text-xl font-bold">Admin Panel</h1></div>
                <div className="flex gap-4">
                    <button onClick={() => window.open('/', '_blank')} className="flex items-center gap-2 bg-blue-50 text-[#0f62fe] px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-100"><Monitor size={16} /> Ver Web</button>
                    <button onClick={() => setIsAuthenticated(false)} className="text-gray-400 hover:text-red-500 transition-colors"><LogOut size={20} /></button>
                </div>
            </header>

            <main className="flex-grow max-w-[1400px] mx-auto w-full p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="space-y-2">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 ml-2">Páginas</div>
                    <SidebarButton tab="hero" icon={ImageIcon} label="Inicio (Hero)" />
                    <SidebarButton tab="clients" icon={Users} label="Clientes" />
                    <SidebarButton tab="nosotros" icon={Info} label="Nosotros" />
                    <SidebarButton tab="servicios" icon={Briefcase} label="Servicios" />
                    <SidebarButton tab="productos" icon={Box} label="Productos" />
                    <SidebarButton tab="instrumentacion" icon={Activity} label="Instrumentación" />
                    <SidebarButton tab="aplicaciones" icon={Layers} label="Aplicaciones" />
                    <SidebarButton tab="contacto" icon={Mail} label="Contacto" />
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-8 mb-4 ml-2">Global</div>
                    <SidebarButton tab="brand" icon={Edit} label="Marca" />
                    <SidebarButton tab="navigation" icon={MenuIcon} label="Menú" />
                    <button onClick={resetContent} className="w-full mt-8 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 flex items-center gap-3 text-sm font-bold border border-transparent transition-all"><RotateCcw size={18} /> Restaurar Fábrica</button>
                </div>

                <div className="lg:col-span-3 space-y-6">
                    {activeTab === 'hero' && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-8">
                            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold">Carrusel de Inicio</h2><button onClick={() => updateHeroImages([...content.heroImages, { id: Math.random().toString(36).substr(2, 9), url: '', title: '', description: '' }])} className="bg-[#0f62fe] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"><Plus size={16} /> Agregar Slide</button></div>
                            <div className="space-y-6">{content.heroImages.map((s) => (
                                <div key={s.id} className="p-6 bg-gray-50 rounded-2xl border relative">
                                    <button onClick={() => updateHeroImages(content.heroImages.filter(x => x.id !== s.id))} className="absolute top-4 right-4 text-red-400 hover:text-red-600"><Trash2 size={20} /></button>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <input type="text" value={s.title} onChange={e => updateHeroImages(content.heroImages.map(x => x.id === s.id ? {...x, title: e.target.value} : x))} className="w-full p-3 border rounded-xl text-sm" placeholder="Título" />
                                            <textarea value={s.description} onChange={e => updateHeroImages(content.heroImages.map(x => x.id === s.id ? {...x, description: e.target.value} : x))} className="w-full p-3 border rounded-xl text-sm h-24" placeholder="Slogan" />
                                        </div>
                                        <MediaEditor value={s.url} onChange={url => updateHeroImages(content.heroImages.map(x => x.id === s.id ? {...x, url} : x))} label="Imagen URL" />
                                    </div>
                                </div>
                            ))}</div>
                        </div>
                    )}

                    {activeTab === 'clients' && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-8">
                            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold">Logos de Clientes</h2><button onClick={() => updateClients([...content.clients, { id: Math.random().toString(36).substr(2, 9), name: '', logoUrl: '' }])} className="bg-[#0f62fe] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"><Plus size={16} /> Agregar Cliente</button></div>
                            <div className="grid md:grid-cols-2 gap-6">{content.clients.map((c) => (
                                <div key={c.id} className="p-6 bg-gray-50 rounded-2xl border relative">
                                    <button onClick={() => updateClients(content.clients.filter(x => x.id !== c.id))} className="absolute top-4 right-4 text-red-400 hover:text-red-600"><Trash2 size={20} /></button>
                                    <div className="space-y-4">
                                        <input type="text" value={c.name} onChange={e => handleClientChange(c.id, 'name', e.target.value)} className="w-full p-3 border rounded-xl text-sm" placeholder="Nombre del Cliente" />
                                        <MediaEditor value={c.logoUrl} onChange={logoUrl => handleClientChange(c.id, 'logoUrl', logoUrl)} label="Logo URL" />
                                    </div>
                                </div>
                            ))}</div>
                        </div>
                    )}

                    {activeTab === 'nosotros' && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
                            <h2 className="text-2xl font-bold">Página Nosotros</h2>
                            <div className="space-y-4">
                                <label className="text-xs font-bold uppercase text-gray-400">Título Hero</label>
                                <input type="text" value={content.nosotros.title} onChange={e => updateSection('nosotros', { title: e.target.value })} className="w-full p-3 border rounded-xl text-lg font-bold" />
                                <label className="text-xs font-bold uppercase text-gray-400">Historia</label>
                                <textarea value={content.nosotros.historia} onChange={e => updateSection('nosotros', { historia: e.target.value })} className="w-full p-3 border rounded-xl h-32" />
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div><label className="text-xs font-bold uppercase text-gray-400">Misión</label><textarea value={content.nosotros.mision} onChange={e => updateSection('nosotros', { mision: e.target.value })} className="w-full p-3 border rounded-xl h-24" /></div>
                                    <div><label className="text-xs font-bold uppercase text-gray-400">Visión</label><textarea value={content.nosotros.vision} onChange={e => updateSection('nosotros', { vision: e.target.value })} className="w-full p-3 border rounded-xl h-24" /></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {['servicios', 'productos', 'instrumentacion', 'aplicaciones'].includes(activeTab) && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-8">
                            <div className="flex justify-between items-center uppercase font-bold tracking-widest"><h2 className="text-2xl">{activeTab}</h2><button onClick={() => addGridItem(activeTab as any)} className="bg-[#0f62fe] text-white px-4 py-2 rounded-xl text-sm flex items-center gap-2"><Plus size={16} /> Agregar</button></div>
                            <div className="space-y-6">{(content[activeTab as keyof typeof content] as GridItem[]).map(item => (
                                <div key={item.id} className="p-6 bg-gray-50 rounded-2xl border relative">
                                    <button onClick={() => deleteGridItem(activeTab as any, item.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-600"><Trash2 size={20} /></button>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <input type="text" value={item.titulo} onChange={e => handleGridItemChange(activeTab as any, item.id, 'titulo', e.target.value)} className="w-full p-3 border rounded-xl text-sm font-bold" placeholder="Título" />
                                            <textarea value={item.descripcion} onChange={e => handleGridItemChange(activeTab as any, item.id, 'descripcion', e.target.value)} className="w-full p-3 border rounded-xl text-sm h-20" placeholder="Descripción" />
                                            <input type="text" value={item.categoria} onChange={e => handleGridItemChange(activeTab as any, item.id, 'categoria', e.target.value)} className="w-full p-3 border rounded-xl text-xs uppercase" placeholder="Categoría" />
                                        </div>
                                        <MediaEditor value={item.imageUrl} onChange={url => handleGridItemChange(activeTab as any, item.id, 'imageUrl', url)} label="Imagen" />
                                    </div>
                                </div>
                            ))}</div>
                        </div>
                    )}

                    {activeTab === 'contacto' && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
                            <h2 className="text-2xl font-bold">Configuración de Contacto</h2>
                            <div className="grid gap-4">
                                <div><label className="text-xs font-bold uppercase text-gray-400">Título</label><input type="text" value={content.contacto.title} onChange={e => updateSection('contacto', { title: e.target.value })} className="w-full p-3 border rounded-xl font-bold" /></div>
                                <div><label className="text-xs font-bold uppercase text-gray-400">Descripción</label><textarea value={content.contacto.description} onChange={e => updateSection('contacto', { description: e.target.value })} className="w-full p-3 border rounded-xl h-20" /></div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div><label className="text-xs font-bold uppercase text-gray-400">Dirección</label><input type="text" value={content.contacto.direccion} onChange={e => updateSection('contacto', { direccion: e.target.value })} className="w-full p-3 border rounded-xl" /></div>
                                    <div><label className="text-xs font-bold uppercase text-gray-400">Teléfono</label><input type="text" value={content.contacto.telefono} onChange={e => updateSection('contacto', { telefono: e.target.value })} className="w-full p-3 border rounded-xl" /></div>
                                </div>
                                <div><label className="text-xs font-bold uppercase text-gray-400">Email</label><input type="text" value={content.contacto.email} onChange={e => updateSection('contacto', { email: e.target.value })} className="w-full p-3 border rounded-xl" /></div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'brand' && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
                            <h2 className="text-2xl font-bold">Identidad de Marca</h2>
                            <div className="space-y-4">
                                <label className="text-xs font-bold uppercase text-gray-400">Nombre de la Empresa</label>
                                <input type="text" value={content.brand.name} onChange={e => updateBrand({ name: e.target.value })} className="w-full p-3 border rounded-xl" />
                                <div className="p-4 bg-blue-50 text-blue-700 rounded-xl text-sm border border-blue-100">
                                    El logotipo de la empresa está configurado como fijo y no puede ser modificado desde el panel para preservar la identidad corporativa.
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'navigation' && (
                        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
                            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold">Menú de Navegación</h2><button onClick={() => updateNavigation([...content.navigation, { id: Math.random().toString(36).substr(2, 9), name: 'Nuevo', path: '/' }])} className="bg-[#0f62fe] text-white px-4 py-2 rounded-xl text-sm flex items-center gap-2"><Plus size={16} /> Agregar Link</button></div>
                            <div className="space-y-4">{content.navigation.map(n => (
                                <div key={n.id} className="flex gap-4 items-end bg-gray-50 p-4 rounded-xl border">
                                    <div className="flex-grow grid grid-cols-2 gap-4">
                                        <div><label className="text-[10px] font-bold uppercase text-gray-400">Etiqueta</label><input type="text" value={n.name} onChange={e => updateNavigation(content.navigation.map(x => x.id === n.id ? {...x, name: e.target.value} : x))} className="w-full p-2 border rounded-lg text-sm" /></div>
                                        <div><label className="text-[10px] font-bold uppercase text-gray-400">Ruta</label><input type="text" value={n.path} onChange={e => updateNavigation(content.navigation.map(x => x.id === n.id ? {...x, path: e.target.value} : x))} className="w-full p-2 border rounded-lg text-sm" /></div>
                                    </div>
                                    <button onClick={() => updateNavigation(content.navigation.filter(x => x.id !== n.id))} className="p-2 text-red-400 hover:text-red-600"><Trash2 size={20} /></button>
                                </div>
                            ))}</div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
