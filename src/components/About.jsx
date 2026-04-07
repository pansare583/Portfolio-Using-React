import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Globe, Database } from 'lucide-react';

const About = () => {
  const interests = [
    { icon: <Code2 size={24} />, title: "Full Stack Development", desc: "Building end-to-end applications." },
    { icon: <BookOpen size={24} />, title: "Continuous Learning", desc: "Staying updated with new techs." },
    { icon: <Globe size={24} />, title: "Web Technologies", desc: "Passionate about modern web standards." },
    { icon: <Database size={24} />, title: "Data Management", desc: "Working with SQL and Databases." }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-navy-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-accent-light font-bold tracking-widest uppercase text-sm mb-3 block">01. About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-6 font-display">Who I Am</h2>
          <div className="w-20 h-1.5 bg-accent-light rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-navy-900 dark:text-navy-100 leading-tight">
              I'm a passionate Computer Science student and <span className="text-accent-light italic">Aspiring Developer.</span>
            </h3>
            <p className="text-navy-600 dark:text-navy-400 text-lg leading-relaxed">
              I am currently pursuing my studies in Computer Science with a strong interest in Full Stack Development. 
              My journey in tech is driven by a curiosity to understand how things work and a desire to build solutions that solve real-world problems.
            </p>
            <p className="text-navy-600 dark:text-navy-400 text-lg leading-relaxed">
              I specialize in technologies like <span className="font-bold text-navy-900 dark:text-white">Java, Spring Boot, React, Python, and SQL.</span> 
              I am always eager to learn new frameworks and improve my coding skills through practical projects and collaboration.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {interests.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-5 rounded-2xl border border-navy-100 dark:border-navy-800 hover:border-accent-light dark:hover:border-accent-light transition-colors bg-navy-50/30 dark:bg-navy-900/50">
                  <div className="text-accent-light p-2.5 bg-white dark:bg-navy-900 rounded-xl shadow-sm border border-navy-100 dark:border-navy-800">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-900 dark:text-navy-100 mb-1">{item.title}</h4>
                    <p className="text-navy-500 dark:text-navy-400 text-sm leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats Area */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="space-y-6">
              <div className="bg-navy-950 dark:bg-navy-900 p-10 rounded-3xl text-white text-center shadow-2xl shadow-navy-950/20 group hover:-translate-y-2 transition-all">
                <p className="text-5xl font-bold mb-2 group-hover:text-accent-light transition-colors">CS</p>
                <p className="text-xs font-bold opacity-70 uppercase tracking-[0.2em]">Student</p>
              </div>
              <div className="bg-accent-light p-10 rounded-3xl text-white text-center shadow-2xl shadow-accent-light/20 group hover:-translate-y-2 transition-all">
                <p className="text-5xl font-bold mb-2">5+</p>
                <p className="text-xs font-bold opacity-70 uppercase tracking-[0.2em]">Projects</p>
              </div>
            </div>
            <div className="pt-12 space-y-6">
              <div className="bg-white dark:bg-navy-800 p-10 rounded-3xl text-navy-950 dark:text-white text-center border border-navy-100 dark:border-navy-700 shadow-xl group hover:-translate-y-2 transition-all">
                <p className="text-5xl font-bold mb-2 text-accent-light">10+</p>
                <p className="text-xs font-bold text-navy-500 dark:text-navy-400 uppercase tracking-[0.2em]">Skills</p>
              </div>
              <div className="bg-navy-100 dark:bg-navy-900 p-10 rounded-3xl text-navy-900 dark:text-navy-100 text-center border border-navy-200 dark:border-navy-800 group hover:-translate-y-2 transition-all">
                <p className="text-5xl font-bold mb-2">2026</p>
                <p className="text-xs font-bold opacity-70 uppercase tracking-[0.2em]">Graduation</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
