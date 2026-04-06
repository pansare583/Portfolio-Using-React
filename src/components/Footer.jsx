import React from 'react';
import { Github, Linkedin, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-navy-darkest pt-20 pb-10 border-t border-white/5">
            <div className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    
                    {/* Brand Section */}
                    <div className="md:col-span-2 space-y-6">
                        <a href="#home" className="text-2xl font-bold font-outfit">
                            Priti<span className="gradient-text">.Dev</span>
                        </a>
                        <p className="text-[#94a3b8] text-lg max-w-sm leading-relaxed">
                            Creating modern, user-centric web applications with a focus on clean design and robust backend architectures.
                        </p>
                        <div className="flex gap-5">
                            <a href="https://github.com/pansare583" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-white transition-colors">
                                <Github size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/priti-pansare-382a2926a/" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-white transition-colors">
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-lg uppercase tracking-widest">Navigation</h4>
                        <ul className="space-y-4 text-[#94a3b8]">
                            <li><a href="#home" className="hover:text-primary-light transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-primary-light transition-colors">About</a></li>
                            <li><a href="#skills" className="hover:text-primary-light transition-colors">Skills</a></li>
                            <li><a href="#projects" className="hover:text-primary-light transition-colors">Projects</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-lg uppercase tracking-widest">Connect</h4>
                        <ul className="space-y-4 text-[#94a3b8]">
                            <li className="flex items-center gap-3"><Mail size={16} /> pansarepriti09@gmail.com</li>
                            <li className="flex items-center gap-3"><Phone size={16} /> +91-9307897906</li>
                            <li className="flex items-center gap-3"><MapPin size={16} /> Pune, MH</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[#64748b] text-sm">
                        &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Priti Pansare</span>. 
                        Indira College, Pune.
                    </p>
                    <p className="text-[#64748b] text-sm flex items-center gap-2">
                        Designed & Built with <Heart size={14} className="text-red-500 fill-red-500" /> by Priti
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
