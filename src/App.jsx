import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Info from './components/Info';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';

function App() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="relative selection:bg-primary-light selection:text-white">
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] bg-navy-darkest flex items-center justify-center"
                    >
                        <div className="relative flex flex-col items-center gap-6">
                            <div className="w-20 h-20 border-4 border-white/5 border-t-primary-light rounded-full animate-spin"></div>
                            <motion.span 
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="text-white font-outfit font-black uppercase tracking-[0.3em]"
                            >
                                Designing...
                            </motion.span>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="app-container"
                    >
                        <CustomCursor />
                        <Navbar />
                        <main className="relative overflow-hidden">
                            <Hero />
                            <About />
                            <Education />
                            <Skills />
                            <Projects />
                            <Info />
                            <Contact />
                        </main>
                        <Footer />
                        <ScrollToTop />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
