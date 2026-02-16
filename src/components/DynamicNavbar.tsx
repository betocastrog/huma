import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { Menu, X } from 'lucide-react';

const DynamicNavbar: React.FC = () => {
    const { content } = useContent();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className="fixed top-0 left-0 w-full bg-white text-[#161616] border-b border-[#e0e0e0] z-50 h-14">
            <div className="max-w-[1584px] mx-auto px-4 h-full flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-8 h-full">
                    <Link to="/" className="flex items-center gap-2 pr-4 md:pr-6 md:border-r md:border-[#e0e0e0] h-full" onClick={() => setIsMenuOpen(false)}>
                        <img
                            src={content.brand.logoUrl}
                            alt="Logo"
                            className="h-7 md:h-8 w-auto object-contain"
                        />
                        <span className="hidden sm:inline font-bold text-sm uppercase tracking-tighter">Huma</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center h-full">
                        {content.navigation.map((item) => (
                            <Link
                                key={item.id}
                                to={item.path}
                                className={`text-xs lg:text-sm h-full flex items-center px-3 lg:px-4 transition-colors relative hover:bg-[#f4f4f4] ${location.pathname === item.path
                                    ? 'bg-[#f4f4f4] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#0F62FE]'
                                    : ''
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <Link
                        to="/contacto"
                        className="hidden sm:block bg-[#0f62fe] text-white px-4 md:px-6 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-[#0043ce] transition-all"
                    >
                        CONTACTAR
                    </Link>
                    
                    {/* Mobile Menu Toggle */}
                    <button 
                        onClick={toggleMenu}
                        className="p-2 md:hidden text-[#161616] hover:bg-[#f4f4f4] rounded-sm transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <div className={`fixed inset-0 top-14 bg-white z-40 transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col p-6 space-y-4">
                    {content.navigation.map((item) => (
                        <Link
                            key={item.id}
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={`text-lg font-light border-b border-gray-100 pb-4 ${location.pathname === item.path ? 'text-[#0f62fe] font-medium' : 'text-[#161616]'}`}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        to="/contacto"
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full bg-[#0f62fe] text-white py-4 text-center text-sm font-bold uppercase tracking-widest mt-4"
                    >
                        CONTACTAR AHORA
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default DynamicNavbar;
