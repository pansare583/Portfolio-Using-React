import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Code2, Globe, Cpu } from 'lucide-react';

const Projects = () => {
    const [filter, setFilter] = useState('All');
    
    const categories = ['All', 'Full Stack', 'Web', 'Java', 'Other'];
    
    const projects = [
        {
            title: 'Job Portal Web Application',
            category: 'Full Stack',
            stack: ['React', 'Node.js', 'MongoDB', 'JWT'],
            description: 'A comprehensive job portal featuring role-based access for recruiters and candidates, secure auth, and real-time job filtering.',
            github: 'https://github.com/pansare583',
            live: '#',
            image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'E-Commerce Platform',
            category: 'Java',
            stack: ['Spring Boot', 'MySQL', 'Hibernate', 'Security'],
            description: 'Advanced e-commerce system with product cataloging, secure order management, and administrative analytics dashboard.',
            github: 'https://github.com/pansare583',
            live: '#',
            image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Bus Ticket Reservation',
            category: 'Web',
            stack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
            description: 'Secure online booking system for bus travelers, featuring real-time availability checks and role-based administrative controls.',
            github: 'https://github.com/pansare583',
            live: '#',
            image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Question Paper Generator',
            category: 'Other',
            stack: ['C#', 'ASP.NET', 'SQL Server', 'MS Word'],
            description: 'Educational tool for automated question paper generation with dynamic formatting and secure database integration.',
            github: 'https://github.com/pansare583',
            live: '#',
            image: 'https://images.unsplash.com/photo-1454165833767-13143896016b?auto=format&fit=crop&q=80&w=800'
        }
    ];

    const filteredProjects = filter === 'All' 
        ? projects 
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="py-24 relative bg-navy-darkest">
            <div className="section-container relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase tracking-wider">Featured Projects</h2>
                    <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
                        A selection of my recent work, showcasing full-stack development and creative problem solving.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 border ${
                                filter === cat 
                                    ? 'bg-primary-dark border-primary-dark shadow-[0_0_20px_rgba(99,102,241,0.3)] text-white' 
                                    : 'bg-white/5 border-white/5 text-[#94a3b8] hover:border-white/20'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Project Grid */}
                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, idx) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="group relative overflow-hidden glass rounded-3xl flex flex-col h-full"
                            >
                                {/* Project Image Wrapper */}
                                <div className="h-72 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-navy-darkest/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                                    <img 
                                        src={project.image} 
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    <div className="absolute top-6 left-6 z-20">
                                        <span className="px-4 py-2 bg-primary-dark backdrop-blur-md rounded-xl text-xs font-black uppercase text-white shadow-xl">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-10 flex flex-col flex-1 space-y-6">
                                    <div className="space-y-3">
                                        <h3 className="text-2xl font-bold text-white group-hover:text-primary-light transition-colors duration-300">{project.title}</h3>
                                        <p className="text-[#94a3b8] line-clamp-2 leading-relaxed h-12">{project.description}</p>
                                    </div>

                                    {/* Tech Stack Pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.stack.map(tech => (
                                            <span key={tech} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-white/50">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="pt-6 border-t border-white/5 flex gap-5 mt-auto">
                                        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-white hover:text-primary-light transition-colors group/link">
                                            <Github size={18} /> Code
                                            <ExternalLink size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                                        </a>
                                        <a href={project.live} className="flex items-center gap-2 text-sm font-bold text-[#94a3b8] hover:text-white transition-colors group/link">
                                            <Globe size={18} /> Demo
                                            <ExternalLink size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
