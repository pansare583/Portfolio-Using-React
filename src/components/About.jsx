import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Target, Award, Quote, Search } from 'lucide-react';

const About = () => {
    const highlights = [
        { 
            icon: GraduationCap, 
            title: "Education", 
            text: "M.Sc Computer Science (Pursuing) with 81% + 87% in B.Sc CS",
            color: "text-purple-400"
        },
        { 
            icon: Target, 
            title: "Goal", 
            text: "Building scalable backend microservices and modern React UIs.",
            color: "text-cyan-400"
        },
        { 
            icon: Award, 
            title: "Expertise", 
            text: "Java Spring Boot, MERN Stack, and Machine Learning Traffic Prediction.",
            color: "text-pink-400"
        },
        { 
            icon: Search, 
            title: "Passion", 
            text: "Always exploring new frameworks and UI/UX design patterns.",
            color: "text-blue-400"
        }
    ];

    return (
        <section id="about" className="relative">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase tracking-wider">About Me</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-dark to-secondary-light mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Main Bio Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-12 glass p-8 md:p-12 relative overflow-hidden"
                    >
                        <Quote className="absolute top-8 right-8 text-white/5" size={120} />
                        
                        <div className="relative z-10 space-y-8">
                            <h3 className="text-3xl font-bold text-white leading-tight">
                                Delivering <span className="text-primary-light">modern solutions</span> through 
                                dedicated full-stack development and continuous learning.
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <p className="text-[#94a3b8] text-lg leading-relaxed">
                                    I am a dedicated Computer Science student currently pursuing my <span className="text-white font-semibold">Master of Science (M.Sc.)</span> at Indira College of Commerce and Science, Pune. 
                                    I specialize in bridging the gap between design and functionality.
                                </p>
                                <p className="text-[#94a3b8] text-lg leading-relaxed">
                                    My passion lies in solving complex problems with high-performance code. 
                                    With expert knowledge in <span className="text-white font-semibold">Java, React, and MySQL</span>, I build applications that are as reliable as they are beautiful.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* High-level Stat Grid */}
                    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass glass-hover p-8 space-y-4"
                            >
                                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${item.color} shadow-lg`}>
                                    <item.icon size={28} />
                                </div>
                                <h4 className="text-xl font-bold text-white">{item.title}</h4>
                                <p className="text-[#64748b] leading-snug">{item.text}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
