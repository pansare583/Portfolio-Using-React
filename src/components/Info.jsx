import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, User, Calendar, MapPin, Languages, Heart, Flag } from 'lucide-react';

const Info = () => {
    const certificates = [
        'Introduction to Artificial Intelligence (Certification)',
        'Value Added Course: "Integration Framework" and "Cloud Computing"',
    ];

    const achievements = [
        'Research Publication: Traffic Prediction using Machine Learning models.',
    ];

    const personalDetails = [
        { icon: <Calendar size={18} />, label: 'Born', value: '6th March 2003' },
        { icon: <Flag size={18} />, label: 'Citizenship', value: 'Indian' },
        { icon: <Languages size={18} />, label: 'Languages', value: 'English, Marathi, Hindi' },
        { icon: <Heart size={18} />, label: 'Passions', value: 'Graphic Design, Cooking, Robotics' },
        { icon: <MapPin size={18} />, label: 'Location', value: 'Tathawade, Pune, MH' },
    ];

    return (
        <section id="info" className="py-24 relative bg-navy-darkest overflow-hidden">
            <div className="section-container relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Certs & Accomplishments */}
                    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 space-y-6 glass-hover"
                        >
                            <div className="flex items-center gap-4 text-white">
                                <div className="p-3 bg-white/5 rounded-xl text-primary-light">
                                    <Award size={28} />
                                </div>
                                <h3 className="text-2xl font-bold font-outfit">Certifications</h3>
                            </div>
                            <ul className="space-y-4">
                                {certificates.map((cert, i) => (
                                    <li key={i} className="flex gap-4 text-[#94a3b8] group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-light mt-2 group-hover:scale-150 transition-transform shadow-[0_0_10px_#818cf8]"></div>
                                        <span className="text-sm font-medium">{cert}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 space-y-6 glass-hover"
                        >
                            <div className="flex items-center gap-4 text-white">
                                <div className="p-3 bg-white/5 rounded-xl text-secondary-light">
                                    <Trophy size={28} />
                                </div>
                                <h3 className="text-2xl font-bold font-outfit">Accomplishments</h3>
                            </div>
                            <ul className="space-y-4">
                                {achievements.map((ach, i) => (
                                    <li key={i} className="flex gap-4 text-[#94a3b8] group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-secondary-light mt-2 group-hover:scale-150 transition-transform shadow-[0_0_10px_#a855f7]"></div>
                                        <span className="text-sm font-medium">{ach}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Personal Discovery Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-12 glass p-10 space-y-10"
                    >
                        <div className="flex items-center gap-4 text-white">
                            <div className="p-3 bg-white/5 rounded-xl text-pink-400">
                                <User size={28} />
                            </div>
                            <h3 className="text-2xl font-bold font-outfit">Individual Insights</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                            {personalDetails.map((detail, i) => (
                                <div key={i} className="space-y-3 group">
                                    <div className="text-primary-light group-hover:scale-110 transition-transform duration-300 w-fit">{detail.icon}</div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">{detail.label}</p>
                                        <p className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">{detail.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-dark/5 blur-[120px] -z-10"></div>
        </section>
    );
};

export default Info;
