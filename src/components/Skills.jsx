import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench, Globe, Smartphone, ShieldCheck, Zap } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: "Frontend Development",
      icon: <Layout className="text-white" size={32} />,
      bgColor: "bg-blue-600",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Bootstrap"]
    },
    {
      title: "Backend Development",
      icon: <Server className="text-white" size={32} />,
      bgColor: "bg-navy-900 dark:bg-navy-800",
      skills: ["Java", "Spring Boot", "Python", "RESTful APIs", "JWT Auth", "Hibernate"]
    },
    {
      title: "Database Management",
      icon: <Database className="text-white" size={32} />,
      bgColor: "bg-accent-light",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL Optimization", "Relational Mapping"]
    },
    {
      title: "Tools & DevOps",
      icon: <Wrench className="text-white" size={32} />,
      bgColor: "bg-indigo-600",
      skills: ["Git & GitHub", "Docker", "VS Code", "Postman", "Vite", "npm/yarn"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-navy-50/50 dark:bg-navy-950/20 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-accent-light font-bold tracking-widest uppercase text-sm mb-3 block">02. My Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-6 font-display">Technical Skills</h2>
          <div className="w-20 h-1.5 bg-accent-light mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-10 bg-white dark:bg-navy-900/50 border border-navy-100 dark:border-navy-800 rounded-[2.5rem] hover:border-accent-light/50 dark:hover:border-accent-light/50 transition-all hover:shadow-2xl hover:shadow-navy-900/5 group relative overflow-hidden"
            >
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 dark:bg-navy-950 -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <div className={`w-20 h-20 ${cat.bgColor} rounded-3xl flex items-center justify-center mb-8 shadow-xl transform group-hover:rotate-6 transition-transform duration-500`}>
                  {cat.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-navy-950 dark:text-white mb-8 font-display">{cat.title}</h3>
                
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="flex items-center gap-2 px-5 py-2.5 bg-navy-50/50 dark:bg-navy-950/40 text-navy-800 dark:text-navy-300 text-sm font-bold rounded-xl border border-navy-100/50 dark:border-navy-800 hover:bg-white dark:hover:bg-navy-950 hover:border-accent-light dark:hover:border-accent-light hover:text-accent-light dark:hover:text-accent-light transition-all"
                    >
                      <Zap size={14} className="text-accent-light" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
