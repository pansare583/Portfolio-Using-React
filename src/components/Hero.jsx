import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowRight, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-white dark:bg-navy-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-accent-light font-bold tracking-widest uppercase text-sm mb-4">Available for opportunities</h2>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-navy-950 dark:text-white mb-4 leading-[1.1] font-display">
                Priti <span className="text-accent-light">Pansare</span>
              </h1>
              <h3 className="text-xl md:text-2xl font-semibold text-navy-800 dark:text-navy-100 mb-6">
                Software Engineer Trainee Intern | Full Stack Developer
              </h3>
              <p className="text-lg md:text-xl text-navy-600 dark:text-navy-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Building robust, scalable applications with a focus on clean code and exceptional user experience.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="/Priti_CV.pdf" 
                  download 
                  className="w-full sm:w-auto px-8 py-4 bg-navy-950 dark:bg-accent-light hover:bg-navy-800 dark:hover:bg-accent-dark text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-navy-950/20 dark:shadow-accent-light/10"
                >
                  <Download size={20} />
                  Download Resume
                </a>
                <div className="flex items-center gap-4 w-full sm:w-auto justify-center">
                  <a 
                    href="mailto:pansarepriti09@gmail.com" 
                    className="flex-1 sm:flex-none px-6 py-4 bg-white dark:bg-transparent border-2 border-navy-100 dark:border-navy-800 hover:border-accent-light dark:hover:border-accent-light text-navy-700 dark:text-navy-300 hover:text-accent-light dark:hover:text-accent-light font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    title="Send Email"
                  >
                    <Mail size={20} />
                  </a>
                  <a 
                    href="tel:+919307897906" 
                    className="flex-1 sm:flex-none px-6 py-4 bg-white dark:bg-transparent border-2 border-navy-100 dark:border-navy-800 hover:border-accent-light dark:hover:border-accent-light text-navy-700 dark:text-navy-300 hover:text-accent-light dark:hover:text-accent-light font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    title="Call Now"
                  >
                    <Phone size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Image/Graphic */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Background decoration */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-accent-light/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-navy-900/5 dark:bg-accent-light/5 rounded-full blur-3xl"></div>
              
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-navy-100 dark:border-navy-800">
                <img 
                  src="/mypicture.jpeg" 
                  alt="Priti Pansare" 
                  className="w-full h-full object-cover transition-all duration-700"
                  onError={(e) => {
                    e.target.src = "https://ui-avatars.com/api/?name=Priti+Pansare&background=0f172a&color=fff&size=512";
                  }}
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
