import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, User, Calendar, MapPin, Languages, Heart, Flag } from 'lucide-react';

const Info = () => {
    const certificates = [
        'Introduction to Artificial Intelligence',
        'Value Added Course in "Integration Framework" and "Cloud Computing"',
    ];

    const achievements = [
        'Published Research Project on Traffic Prediction using machine learning.',
    ];

    const personalDetails = [
        { icon: <Calendar size={18} />, label: 'Date of Birth', value: '6th March 2003' },
        { icon: <Flag size={18} />, label: 'Nationality', value: 'Indian' },
        { icon: <User size={18} />, label: 'Gender', value: 'Female' },
        { icon: <Languages size={18} />, label: 'Languages', value: 'English, Marathi, Hindi' },
        { icon: <Heart size={18} />, label: 'Hobbies', value: 'Craft Designing, Cooking, Gardening' },
        { icon: <MapPin size={18} />, label: 'Current Address', value: 'Tathawade, Pune, Maharastra, 411033' },
        { icon: <MapPin size={18} />, label: 'Permanent Address', value: 'Wakadi, Tal.Rahata, Dist.A.Nagar, 413719' },
    ];

    return (
        <section id="info" style={{ backgroundColor: 'rgba(255,255,255,0.01)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>

                    {/* Certificates & Achievements */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card"
                            style={{ padding: '2rem' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <Award className="gradient-text" size={28} />
                                <h3 style={{ fontSize: '1.5rem' }}>Certificates</h3>
                            </div>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {certificates.map((cert, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
                                        <div style={{ minWidth: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%', marginTop: '6px' }}></div>
                                        {cert}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card"
                            style={{ padding: '2rem' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <Trophy className="gradient-text" size={28} />
                                <h3 style={{ fontSize: '1.5rem' }}>Achievements</h3>
                            </div>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {achievements.map((ach, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
                                        <div style={{ minWidth: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%', marginTop: '6px' }}></div>
                                        {ach}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Personal Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-card"
                        style={{ padding: '2rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                            <User className="gradient-text" size={28} />
                            <h3 style={{ fontSize: '1.5rem' }}>Personal Details</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {personalDetails.map((detail, i) => (
                                <div key={i} style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                                    <div style={{ color: 'var(--primary)', marginTop: '2px' }}>{detail.icon}</div>
                                    <div>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>{detail.label}</p>
                                        <p style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{detail.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Info;
