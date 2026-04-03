import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{ color: 'var(--primary)', fontWeight: 500, marginBottom: '1rem' }}>Fullstack Developer | M.Sc. CS</h2>
                        <h1 style={{ fontSize: '4rem', lineHeight: 1.1, fontWeight: 700, marginBottom: '1.5rem' }}>
                            Hi, I'm <span className="gradient-text">Priti Pansare</span>
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '2.5rem', maxWidth: '600px' }}>
                            To pursue a career in the field of Computer Science, achieve great success and take the
                            organization towards its vision by utilizing my knowledge and interpersonal skills.
                        </p>

                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <a href="/Priti_CV.pdf" download="Priti_Pansare_CV.pdf">
                                <button style={{
                                    background: 'var(--gradient)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '0.8rem 2rem',
                                    borderRadius: '50px',
                                    fontWeight: 600,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    Download Resume <Download size={18} />
                                </button>
                            </a>
                            <a href="#projects">
                                <button style={{
                                    background: 'transparent',
                                    color: 'white',
                                    border: '1px solid var(--glass-border)',
                                    padding: '0.8rem 2rem',
                                    borderRadius: '50px',
                                    fontWeight: 600,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    View Projects <ChevronRight size={18} />
                                </button>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        style={{ position: 'relative' }}
                    >
                        <div style={{
                            width: '400px',
                            height: '400px',
                            background: 'var(--gradient)',
                            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70% ',
                            filter: 'blur(80px)',
                            opacity: 0.2,
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            zIndex: -1
                        }}></div>
                        <div className="glass-card" style={{ padding: '0.8rem', overflow: 'hidden', borderRadius: '2rem' }}>
                            <img
                                src="/mypicture.jpeg"
                                alt="Priti Pansare"
                                style={{
                                    width: '100%',
                                    height: '450px',
                                    objectFit: 'cover',
                                    borderRadius: '1.5rem',
                                }}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
