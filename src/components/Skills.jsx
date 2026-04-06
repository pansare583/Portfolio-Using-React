import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Terminal, CheckCircle2 } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Frontend Development',
            icon: <Layout size={24} className="text-cyan-400" />,
            description: "Building interactive & performant user interfaces.",
            skills: [
                { name: 'React.js', level: 85 },
                { name: 'JavaScript (ES6+)', level: 90 },
                { name: 'Tailwind CSS', level: 80 },
                { name: 'HTML5 / CSS3', level: 95 },
                { name: 'Responsive Design', level: 90 }
            ],
        },
        {
            title: 'Backend & Logic',
            icon: <Terminal size={24} className="text-purple-400" />,
            description: "Developing robust server-side architectures.",
            skills: [
                { name: 'Java / Spring Boot', level: 85 },
                { name: 'Node.js / Express', level: 75 },
                { name: 'Python', level: 70 },
                { name: 'C / PHP', level: 65 },
                { name: 'RESTful APIs', level: 85 }
            ],
        },
        {
            title: 'Database Management',
            icon: <Database size={24} className="text-orange-400" />,
            description: "Structuring and optimizing data storage.",
            skills: [
                { name: 'MySQL', level: 90 },
                { name: 'MongoDB', level: 75 },
                { name: 'Hive / Hadoop', level: 60 },
                { name: 'JPA / Hibernate', level: 80 }
            ],
        },
        {
            title: 'Essential Tools',
            icon: <Code2 size={24} className="text-pink-400" />,
            description: "Version control and development utilities.",
            skills: [
                { name: 'Git & GitHub', level: 90 },
                { name: 'VS Code', level: 95 },
                { name: 'Postman', level: 85 },
                { name: 'JWT Auth', level: 80 },
                { name: 'Vite / Webpack', level: 75 }
            ],
        },
    ];

    return (
        <section id="skills" className="bg-navy-darkest relative py-24">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase tracking-wider">Tech Stack</h2>
                    <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
                        A comprehensive look at the technologies and tools I use to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {skillCategories.map((cat, index) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-10 space-y-8 glass-hover"
                        >
                            <div className="flex items-start justify-between">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-4 text-white">
                                        <div className="p-3 bg-white/5 rounded-xl">
                                            {cat.icon}
                                        </div>
                                        <h3 className="text-2xl font-bold font-outfit">{cat.title}</h3>
                                    </div>
                                    <p className="text-sm text-[#64748b]">{cat.description}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {cat.skills.map((skill, sIdx) => (
                                    <div key={sIdx} className="space-y-2">
                                        <div className="flex justify-between items-end">
                                            <span className="text-sm font-semibold text-[#94a3b8] flex items-center gap-2">
                                                <CheckCircle2 size={14} className="text-primary-light" />
                                                {skill.name}
                                            </span>
                                            <span className="text-xs font-mono text-white/40">{skill.level}%</span>
                                        </div>
                                        <div className="h-[6px] w-full bg-white/5 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, delay: 0.5 }}
                                                className="h-full bg-gradient-to-r from-primary-dark to-primary-light rounded-full"
                                            />
                                        </div>
                                    </div>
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
