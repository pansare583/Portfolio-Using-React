import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle, ArrowRight, Phone } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_id'; 
        const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_id';
        const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
            .then(() => {
                setSubmitStatus('success');
                setIsSubmitting(false);
                formRef.current.reset();
            }, (error) => {
                setSubmitStatus('error');
                setIsSubmitting(false);
                console.error("EmailJS Error:", error);
            });
    };

    const socialLinks = [
        { icon: <Phone size={24} />, label: 'Phone', value: '+91 9307897906', href: 'tel:+919307897906', color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400' },
        { icon: <Mail size={24} />, label: 'Email', value: 'pansarepriti09@gmail.com', href: 'mailto:pansarepriti09@gmail.com', color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' },
        { icon: <Linkedin size={24} />, label: 'LinkedIn', value: 'Priti Pansare', href: 'https://www.linkedin.com/in/priti-pansare-382a2926a/', color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' },
        { icon: <Github size={24} />, label: 'GitHub', value: 'pansare583', href: 'https://github.com/pansare583', color: 'bg-navy-900 dark:bg-navy-800 text-white' }
    ];

  return (
    <section id="contact" className="py-24 bg-white dark:bg-navy-950 relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-navy-50/50 dark:bg-navy-900/20 -skew-x-12 transform translate-x-1/2"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-left mb-20"
        >
          <span className="text-accent-light font-bold tracking-widest uppercase text-sm mb-3 block">05. Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-950 dark:text-white mb-6 font-display">Let's Connect</h2>
          <div className="w-20 h-1.5 bg-accent-light rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-12"
          >
            <div>
              <h3 className="text-3xl font-bold text-navy-900 dark:text-navy-100 mb-6 font-display">I'm always open to new opportunities and collaborations.</h3>
              <p className="text-navy-600 dark:text-navy-400 text-lg leading-relaxed">
                Whether you have a specific project in mind, a question about my work, or just want to say hello, feel free to reach out. I'll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-6">
              {socialLinks.map((link, idx) => (
                <motion.a 
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 hover:border-accent-light dark:hover:border-accent-light hover:shadow-xl hover:shadow-navy-900/5 transition-all group"
                >
                  <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl ${link.color} transition-transform group-hover:scale-110 shadow-sm`}>
                    {link.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-navy-400 dark:text-navy-500 uppercase tracking-[0.2em] mb-1">{link.label}</p>
                    <p className="text-navy-900 dark:text-white font-bold text-base md:text-lg truncate">{link.value}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                    <ArrowRight size={20} className="text-accent-light" />
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="bg-navy-950 dark:bg-navy-900 p-10 md:p-12 rounded-[3rem] shadow-2xl shadow-navy-950/20 dark:shadow-navy-950/40 relative overflow-hidden transition-colors">
              {/* Form background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-light/10 rounded-full blur-3xl"></div>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-navy-400 dark:text-navy-500 uppercase tracking-widest ml-1">Your Name</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-navy-900/50 dark:bg-navy-950/50 border border-navy-800 dark:border-navy-700 rounded-2xl focus:border-accent-light focus:bg-navy-900 dark:focus:bg-navy-950 outline-none transition-all text-white placeholder:text-navy-600"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-navy-400 dark:text-navy-500 uppercase tracking-widest ml-1">Your Email</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 bg-navy-900/50 dark:bg-navy-950/50 border border-navy-800 dark:border-navy-700 rounded-2xl focus:border-accent-light focus:bg-navy-900 dark:focus:bg-navy-950 outline-none transition-all text-white placeholder:text-navy-600"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-xs font-bold text-navy-400 dark:text-navy-500 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    required
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-4 bg-navy-900/50 dark:bg-navy-950/50 border border-navy-800 dark:border-navy-700 rounded-2xl focus:border-accent-light focus:bg-navy-900 dark:focus:bg-navy-950 outline-none transition-all text-white placeholder:text-navy-600 resize-none"
                  ></textarea>
                </div>

                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl flex items-center gap-3 font-medium"
                    >
                      <CheckCircle size={20} /> Message sent successfully! I'll be in touch soon.
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-accent-light hover:bg-accent-dark text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-accent-light/30 disabled:opacity-50 group font-display text-lg"
                >
                  {isSubmitting ? 'Transmitting...' : 'Send Message'}
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
