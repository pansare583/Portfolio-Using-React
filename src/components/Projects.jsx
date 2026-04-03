import React from 'react';
import { motion } from 'framer-motion';
import { Github, Code } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Job Portal Web Application',
            stack: 'MERN Stack',
            description: 'Developed a full-stack job portal with Recruiter, Candidate, and Admin roles. Implemented secure authentication using JWT and bcrypt.',
            highlights: ['Role-based access', 'Job search & filtering', 'Resume upload'],
            github: 'https://github.com/pansare583',
        },
        {
            title: 'E-Commerce Platform',
            stack: 'Java, Spring Boot, MySQL',
            description: 'Full-featured e-commerce web application with Spring Security, product catalog, and order management system.',
            highlights: ['Spring Security', 'JPA/Hibernate', 'RESTful APIs'],
            github: 'https://github.com/pansare583',
        },
        {
            title: 'Online Bus Ticket Reservation System',
            stack: 'PHP, HTML, CSS, JS, MySQL',
            description: 'Engineered a secure web application for hassle-free bus ticket booking, featuring schedules, role-based access, and online payments.',
            highlights: ['Real-time schedules', 'Online payments', 'Admin dashboard'],
            github: 'https://github.com/pansare583',
        },
        {
            title: 'Question Paper Generator System',
            stack: 'C#, ASP.NET, HTML, CSS, SQL Server',
            description: 'Developed a system to manage and generate question papers with dynamic question handling and automated formatting.',
            highlights: ['Dynamic question handling', 'SQL integration', 'Word exports'],
            github: 'https://github.com/pansare583',
        },
    ];

    return (
        <section id="projects" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
            <div className="container">
                <h2 className="section-title gradient-text" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Featured Projects</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="glass-card"
                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ height: '200px', backgroundColor: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Code size={48} color="var(--primary)" opacity={0.5} />
                            </div>
                            <div style={{ padding: '2rem', flex: 1 }}>
                                <span style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>{project.stack}</span>
                                <h3 style={{ fontSize: '1.4rem', margin: '0.5rem 0 1rem 0' }}>{project.title}</h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{project.description}</p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                                    {project.highlights.map(h => (
                                        <span key={h} style={{ fontSize: '0.75rem', color: 'var(--text-main)', background: 'rgba(99, 102, 241, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                                            {h}
                                        </span>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                                    <a href={project.github} className="glass-card" style={{ padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                        <Github size={16} />View Project
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
