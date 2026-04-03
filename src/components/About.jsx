import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>About Me</h2>
                    <div className="glass-card" style={{ padding: '3rem', maxWidth: '900px', margin: '0 auto' }}>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
                            I am a dedicated Computer Science student currently pursuing my <strong>Master of Science (M.Sc.)</strong> at Indira College of Commerce and Science, Pune. With a strong foundation in both frontend and backend technologies, I strive to build scalable and efficient web applications.
                        </p>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                            My passion lies in solving complex problems through code and continuously learning new frameworks. I have experience in the MERN stack and Java Spring Boot, which allows me to handle both client-side and server-side development seamlessly.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
