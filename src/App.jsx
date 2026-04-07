import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
    const [isLoading, setIsLoading] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    const handleThemeToggle = () => setIsDarkMode(!isDarkMode);

    return (
        <div className={`${isDarkMode ? 'dark' : ''} transition-colors duration-300`}>
            <div className="bg-white dark:bg-navy-950 min-h-screen selection:bg-accent-light/30">
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <motion.div
                            key="loader"
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[9999] bg-white dark:bg-navy-950 flex items-center justify-center transition-colors duration-300"
                        >
                            <div className="w-12 h-12 border-4 border-navy-100 dark:border-navy-800 border-t-accent-light rounded-full animate-spin"></div>
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col"
                        >
                            <Navbar isDarkMode={isDarkMode} toggleTheme={handleThemeToggle} />
                            <main>
                                <Hero />
                                <About />
                                <Skills />
                                <Experience />
                                <Projects />
                                <Contact />
                            </main>
                            <Footer />
                            <ScrollToTop />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default App;
