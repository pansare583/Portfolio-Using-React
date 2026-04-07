import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineer Trainee Intern",
      company: "The DataTech Labs (TDTL)",
      location: "Pune, India (On-site)",
      duration: "February 2026 – Present",
      description: [
        "Developing and optimizing full-stack web applications using Java, Spring Boot, and React.",
        "Collaborating with cross-functional teams to design and implement RESTful APIs.",
        "Gaining hands-on experience in database management with MySQL and SQL optimization.",
        "Utilizing Git for version control and participating in code reviews to ensure quality."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white dark:bg-navy-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-left mb-20"
        >
          <span className="text-accent-light font-bold tracking-widest uppercase text-sm mb-3 block">03. Professional Path</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-6 font-display">Experience</h2>
          <div className="w-20 h-1.5 bg-accent-light rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-0 md:before:left-1/2 before:w-0.5 before:bg-navy-100 dark:before:bg-navy-800">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative flex flex-col md:flex-row items-center"
            >
              {/* Timeline Dot - Now always visible */}
              <div className="absolute left-0 md:left-1/2 w-5 h-5 bg-accent-light rounded-full border-4 border-white dark:border-navy-950 shadow-lg -translate-x-[9px] md:-translate-x-1/2 z-10 transition-colors"></div>
              
              <div className="w-full md:w-1/2 md:pr-16 md:text-right mb-8 md:mb-0 pl-8 md:pl-0">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy-50 dark:bg-navy-900 text-accent-light font-bold text-xs uppercase tracking-wider rounded-lg mb-4">
                  <Calendar size={14} />
                  {exp.duration}
                </div>
                <h3 className="text-2xl font-bold text-navy-950 dark:text-white mb-1 font-display">{exp.title}</h3>
                <p className="text-lg font-bold text-navy-600 dark:text-navy-100 mb-2 flex items-center justify-start md:justify-end gap-2">
                  <Briefcase size={18} className="text-accent-light" />
                  {exp.company}
                </p>
                <p className="text-sm text-navy-400 dark:text-navy-500 flex items-center justify-start md:justify-end gap-2">
                  <MapPin size={16} />
                  {exp.location}
                </p>
              </div>

              <div className="w-full md:w-1/2 md:pl-16 pl-8 transition-colors">
                <div className="bg-navy-50/50 dark:bg-navy-900/50 p-8 rounded-[2rem] border border-navy-100 dark:border-navy-800 hover:border-accent-light/30 transition-all hover:bg-white dark:hover:bg-navy-900 hover:shadow-xl hover:shadow-navy-900/5">
                  <ul className="space-y-4">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex items-start text-navy-600 dark:text-navy-400 leading-relaxed text-sm md:text-base">
                        <span className="text-accent-light mr-3 mt-1.5 font-bold">»</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
