import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 bg-white dark:bg-navy-950 border-t border-navy-100 dark:border-navy-800 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <p className="text-2xl font-bold font-display text-navy-950 dark:text-white">
                            Priti<span className="text-accent-light">Pansare</span>
                        </p>
                        <p className="text-navy-500 dark:text-navy-400 text-sm mt-2">
                            Building the future, one line of code at a time.
                        </p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-2">
                        <div className="flex items-center gap-2 text-navy-600 dark:text-navy-300 font-medium">
                            Designed & Developed with <Heart size={16} className="text-red-500 fill-red-500" /> by Priti
                        </div>
                        <p className="text-navy-400 dark:text-navy-500 text-xs">
                            © {currentYear} All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
