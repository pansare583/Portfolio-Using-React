import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Terminal } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Frontend',
            icon: <Layout className="gradient-text" />,
            skills: ['HTML5', 'CSS3', 'JavaScript', 'ReactJS', 'Responsive Design'],
        },
        {
            title: 'Backend',
            icon: <Database className="gradient-text" />,
            skills: ['Node.js', 'Express.js', 'Java', 'Python', 'C language', 'PHP', 'Spring Boot'],
        },
        {
            title: 'Database',
            icon: <Terminal className="gradient-text" />,
            skills: ['MongoDB', 'MySQL', 'Hive', 'JPA/Hibernate'],
        },
        {
            title: 'Tools',
            icon: <Code2 className="gradient-text" />,
            skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'JWT'],
        },
        {
            title: 'Personal Skills',
            icon: <Layout className="gradient-text" />,
            skills: ['Flexible, Adaptable', 'Trust In Team Work', 'Multitasking', 'Determination & Loyalty', 'Ready to face Challenges'],
        },
    ];

    return (
        <section id="skills">
            <div className="container">
                <h2 className="section-title gradient-text" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Technical Skills</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {skillCategories.map((cat, index) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{ padding: '2rem' }}
                        >
                            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.8rem', borderRadius: '10px' }}>
                                    {cat.icon}
                                </span>
                                <h3 style={{ fontSize: '1.2rem' }}>{cat.title}</h3>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                {cat.skills.map((skill) => (
                                    <span key={skill} style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        padding: '0.4rem 1rem',
                                        borderRadius: '50px',
                                        fontSize: '0.85rem',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        color: 'var(--text-muted)'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
