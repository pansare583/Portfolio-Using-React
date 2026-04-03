import React, { useState, useEffect } from 'react';
import { Github, Linkedin } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Education', href: '#education' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Personal Info', href: '#info' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 100,
            transition: '0.3s',
            padding: scrolled ? '0.75rem 0' : '1.25rem 0',
            backgroundColor: scrolled ? 'rgba(15, 23, 42, 0.8)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#home" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>
                    Priti<span className="gradient-text">Pansare</span>
                </a>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
                            {link.name}
                        </a>
                    ))}
                    <div style={{ display: 'flex', gap: '1rem', marginLeft: '1rem' }}>
                        <a href="https://github.com/pansare583" target="_blank" rel="noreferrer"><Github size={20} color="var(--text-muted)" /></a>
                        <a href="https://www.linkedin.com/in/priti-pansare-382a2926a/" target="_blank" rel="noreferrer"><Linkedin size={20} color="var(--text-muted)" /></a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
