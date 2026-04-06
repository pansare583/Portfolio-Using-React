import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Training', href: '#education' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[1000] px-6 lg:px-8 transition-all duration-500 py-6 ${
            scrolled ? 'bg-navy-darkest/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Branding */}
                <motion.a 
                    href="#home" 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold font-outfit"
                >
                    Priti<span className="gradient-text">.Dev</span>
                </motion.a>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex items-center gap-10">
                    <div className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                className="relative text-sm font-semibold text-[#94a3b8] hover:text-white transition-colors duration-300 group"
                            >
                                {link.name}
                                <span className="absolute bottom-[-6px] left-0 w-0 h-[2px] bg-gradient-to-r from-primary-dark to-secondary-light transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>
                    
                    <div className="w-[1px] h-6 bg-white/10"></div>
                    
                    <div className="flex items-center gap-5">
                        <a href="https://github.com/pansare583" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-white hover:scale-110 transition-all duration-300">
                            <Github size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/priti-pansare-382a2926a/" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-white hover:scale-110 transition-all duration-300">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden text-white/70 hover:text-white transition-colors"
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-navy-deep border-b border-white/5 py-8 md:hidden px-8 flex flex-col gap-6"
                    >
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-xl font-bold text-white/70 hover:text-white transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
