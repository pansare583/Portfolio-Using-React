import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
    const education = [
        {
            degree: 'Master of Science (M.Sc.) in Computer Science',
            institution: 'Indira College of Commerce and Science, Pune',
            period: '2024 – 2026 (Pursuing)',
            grade: '81.23%',
        },
        {
            degree: 'Bachelor of Science (B.Sc.) in Computer Science',
            institution: 'R.B. Narayanrao Borawake College, Shrirampur',
            period: '2021 – 2024',
            grade: '87.78%',
        },
        {
            degree: 'Higher Secondary Certificate (HSC)',
            institution: 'R.B. Narayanrao Borawake College, Shrirampur',
            period: '2019 – 2021',
            grade: '90.33%',
        },
        {
            degree: 'Secondary School Certificate (SSC)',
            institution: 'Shri Laxmi Narayan Vidyalay, Wakadi',
            period: '2018 – 2019',
            grade: '89.60%',
        },
    ];

    return (
        <section id="education" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
            <div className="container">
                <h2 className="section-title gradient-text" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Education</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card"
                            style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                        >
                            <div style={{ background: 'var(--gradient)', padding: '1rem', borderRadius: '12px' }}>
                                <GraduationCap color="white" size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{edu.degree}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: 500, marginBottom: '0.5rem' }}>{edu.institution}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <Calendar size={14} /> {edu.period}
                                    </span>
                                    <span>Grade: {edu.grade}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
