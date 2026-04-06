import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Rocket, Send, Database, Coffee, Code, Layers } from 'lucide-react';

const Hero = () => {
    const [skillIndex, setSkillIndex] = useState(0);
    const skills = ["Full Stack Development", "Backend Architecture", "Java Programming", "Web Applications"];
    
    useEffect(() => {
        const interval = setInterval(() => {
            setSkillIndex((prev) => (prev + 1) % skills.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const floatingIcons = [
        { Icon: Code, color: 'text-blue-400', top: '10%', left: '10%', delay: 0 },
        { Icon: Coffee, color: 'text-orange-400', top: '20%', right: '15%', delay: 0.5 },
        { Icon: Database, color: 'text-cyan-400', bottom: '25%', left: '15%', delay: 1 },
        { Icon: Rocket, color: 'text-purple-400', bottom: '15%', right: '20%', delay: 1.5 },
        { Icon: Layers, color: 'text-pink-400', top: '40%', right: '5%', delay: 2 }
    ];

    return (
        <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-dark/20 blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary-dark/20 blur-[120px] -z-10 animate-pulse"></div>

            <div className="section-container relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    
                    {/* Left Content */}
                    <div className="lg:col-span-7 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full"
                        >
                            <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse shadow-[0_0_10px_#a855f7]"></span>
                            <span className="text-sm font-bold tracking-wider text-primary-light uppercase">Available for Hire</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-4"
                        >
                            <h1 className="text-6xl md:text-8xl font-black font-outfit tracking-tighter leading-none">
                                Hi, I'm <br />
                                <span className="gradient-text">Priti Pansare</span>
                            </h1>
                            
                            <div className="h-12 flex items-center">
                                <AnimatePresence mode="wait">
                                    <motion.p
                                        key={skillIndex}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        className="text-2xl md:text-3xl font-medium text-white/50"
                                    >
                                        Expert in <span className="text-white font-bold">{skills[skillIndex]}</span>
                                    </motion.p>
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg md:text-xl text-[#94a3b8] leading-relaxed max-w-2xl"
                        >
                            Aspiring <span className="text-white font-semibold">Full Stack Developer</span> passionate about building modern web applications. 
                            Dedicated to creating scalable, user-centric solutions with clean code.
                        </motion.p>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-5"
                        >
                            <a href="/Priti_CV.pdf" download className="btn-primary flex items-center gap-3 group">
                                Download CV
                                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                            </a>
                            <a href="#contact" className="btn-secondary flex items-center gap-3 group">
                                Let's Talk
                                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Image with Floating Icons */}
                    <div className="lg:col-span-5 relative flex justify-center items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative"
                        >
                            {/* Orbital Rings */}
                            <div className="absolute inset-[-40px] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]"></div>
                            <div className="absolute inset-[-80px] border border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>

                            {/* Floating Icons */}
                            {floatingIcons.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    style={{ position: 'absolute', top: item.top, bottom: item.bottom, left: item.left, right: item.right }}
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, delay: item.delay, ease: "easeInOut" }}
                                    className={`p-4 glass rounded-2xl ${item.color} shadow-lg z-20 hidden md:block`}
                                >
                                    <item.Icon size={24} />
                                </motion.div>
                            ))}

                            {/* Main Image Frame */}
                            <div className="relative z-10 p-2 glass rounded-full overflow-hidden w-[350px] h-[350px] lg:w-[450px] lg:h-[450px] group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/40 to-secondary-light/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                                <img
                                    src="/mypicture.jpeg"
                                    alt="Priti Pansare"
                                    className="w-full h-full object-cover rounded-full scale-105 group-hover:scale-100 transition-transform duration-700"
                                />
                            </div>

                            {/* Glowing Aura */}
                            <div className="absolute inset-0 bg-primary-dark blur-[100px] opacity-20 -z-10 rounded-full"></div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
