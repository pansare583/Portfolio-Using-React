import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
    const education = [
        {
            degree: 'Master of Science (M.Sc.) in Computer Science',
            institution: 'Indira College of Commerce and Science, Pune',
            period: '2024 – 2026 (Pursuing)',
            grade: '81.23%',
            icon: <GraduationCap size={24} className="text-primary-light" />
        },
        {
            degree: 'Bachelor of Science (B.Sc.) in Computer Science',
            institution: 'R.B. Narayanrao Borawake College, Shrirampur',
            period: '2021 – 2024',
            grade: '87.78%',
            icon: <Award size={24} className="text-secondary-light" />
        },
        {
            degree: 'Higher Secondary Certificate (HSC)',
            institution: 'R.B. Narayanrao Borawake College, Shrirampur',
            period: '2019 – 2021',
            grade: '90.33%',
            icon: <GraduationCap size={24} className="text-pink-400" />
        }
    ];

    return (
        <section id="education" className="py-24 relative overflow-hidden bg-navy-deep">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase tracking-wider">Educational Path</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-dark to-secondary-light mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-8 space-y-6 glass-hover group"
                        >
                            <div className="flex justify-between items-start">
                                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-primary-dark/20 transition-colors duration-500">
                                    {edu.icon}
                                </div>
                                <span className="text-xs font-black uppercase text-[#64748b] bg-white/5 px-4 py-2 rounded-full border border-white/5">
                                    {edu.grade}
                                </span>
                            </div>
                            
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors">{edu.degree}</h3>
                                <p className="text-primary-light font-medium text-sm">{edu.institution}</p>
                                <div className="flex items-center gap-2 text-xs font-semibold text-[#94a3b8] pt-4">
                                    <Calendar size={14} className="text-secondary-light" />
                                    {edu.period}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-dark/5 blur-[100px] -z-10"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-dark/5 blur-[100px] -z-10"></div>
        </section>
    );
};

export default Education;
