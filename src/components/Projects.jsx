import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Job Portal Web Application',
      description: 'A comprehensive job portal featuring role-based access for recruiters and candidates, secure auth, and real-time job filtering.',
      tech: ['React', 'Node.js', 'MongoDB', 'JWT'],
      github: 'https://github.com/pansare583',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Advanced e-commerce system with product cataloging, secure order management, and administrative analytics dashboard.',
      tech: ['Spring Boot', 'MySQL', 'Hibernate'],
      github: 'https://github.com/pansare583',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Bus Ticket Reservation',
      description: 'Secure online booking system for bus travelers, featuring real-time availability checks and role-based administrative controls.',
      tech: ['PHP', 'MySQL', 'JavaScript'],
      github: 'https://github.com/pansare583',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-navy-50/30 dark:bg-navy-950/20 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 font-sans">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-accent-light font-bold tracking-widest uppercase text-sm mb-3 block">04. My Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-6 font-display">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-accent-light mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-navy-900/50 rounded-[2rem] overflow-hidden border border-navy-100 dark:border-navy-800 hover:border-accent-light/30 dark:hover:border-accent-light/30 transition-all hover:shadow-2xl hover:shadow-navy-900/10 flex flex-col h-full"
            >
              <div className="h-64 md:h-72 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-accent-light/10 dark:bg-navy-900 text-accent-light rounded-lg flex items-center justify-center">
                    <Code size={18} />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-950 dark:text-white transition-colors font-display">{project.title}</h3>
                </div>
                
                <p className="text-navy-600 dark:text-navy-400 mb-8 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="px-3 md:px-4 py-1 md:py-1.5 bg-navy-50 dark:bg-navy-950/40 text-navy-600 dark:text-navy-300 text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-lg border border-navy-100 dark:border-navy-800 whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/pansare583" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-navy-950 dark:bg-accent-light text-white font-bold rounded-2xl hover:bg-navy-800 dark:hover:bg-accent-dark transition-all shadow-2xl shadow-navy-950/30 dark:shadow-accent-light/10"
          >
            <Github size={20} />
            Explore More Projects
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
