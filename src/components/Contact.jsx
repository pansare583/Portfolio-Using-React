import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact">
            <div className="container">
                <h2 className="section-title gradient-text" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Get In Touch</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Contact Information</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ background: 'var(--glass)', padding: '1rem', borderRadius: '12px' }}>
                                    <Mail color="var(--primary)" size={24} />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email</p>
                                    <p style={{ fontSize: '1.1rem' }}>pansarepriti09@gmail.com</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ background: 'var(--glass)', padding: '1rem', borderRadius: '12px' }}>
                                    <Phone color="var(--primary)" size={24} />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Phone</p>
                                    <p style={{ fontSize: '1.1rem' }}>+91-9307897906</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ background: 'var(--glass)', padding: '1rem', borderRadius: '12px' }}>
                                    <MapPin color="var(--primary)" size={24} />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Location</p>
                                    <p style={{ fontSize: '1.1rem' }}>Tathawade, Pune, Maharashtra</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card"
                        style={{ padding: '2.5rem' }}
                    >
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: '1rem', borderRadius: '8px', color: 'white', outline: 'none' }}
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: '1rem', borderRadius: '8px', color: 'white', outline: 'none' }}
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Subject"
                                style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: '1rem', borderRadius: '8px', color: 'white', outline: 'none' }}
                            />
                            <textarea
                                placeholder="Your Message"
                                rows="5"
                                style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', padding: '1rem', borderRadius: '8px', color: 'white', outline: 'none', resize: 'none' }}
                            ></textarea>
                            <button style={{
                                background: 'var(--gradient)',
                                color: 'white',
                                border: 'none',
                                padding: '1rem',
                                borderRadius: '8px',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}>
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
