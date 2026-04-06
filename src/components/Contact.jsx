import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Github, Linkedin, Twitter } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
            setSubmitStatus('error');
            setIsSubmitting(false);
            return;
        }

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

    const contactMethods = [
        { icon: Mail, label: 'Email', value: 'pansarepriti09@gmail.com', color: 'text-blue-400' },
        { icon: Phone, label: 'Phone', value: '+91 9307897906', color: 'text-purple-400' },
        { icon: MapPin, label: 'Location', value: 'Pune, Maharashtra', color: 'text-pink-400' }
    ];

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase tracking-wider">Get In Touch</h2>
                    <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
                        Have a project in mind or just want to say hi? I'd love to hear from you!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Contact Info */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="grid grid-cols-1 gap-6">
                            {contactMethods.map((method, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass p-8 flex items-center gap-6 glass-hover"
                                >
                                    <div className={`p-4 bg-white/5 rounded-2xl ${method.color}`}>
                                        <method.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-[#64748b] mb-1">{method.label}</p>
                                        <p className="text-lg font-bold text-white">{method.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="glass p-8 space-y-6">
                            <h3 className="text-xl font-bold text-white">Social Connect</h3>
                            <div className="flex gap-4">
                                <a href="https://github.com/pansare583" target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-2xl text-[#94a3b8] hover:text-white hover:bg-primary-dark transition-all duration-300">
                                    <Github size={24} />
                                </a>
                                <a href="https://www.linkedin.com/in/priti-pansare-382a2926a/" target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-2xl text-[#94a3b8] hover:text-white hover:bg-primary-dark transition-all duration-300">
                                    <Linkedin size={24} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-7 glass p-10 md:p-12 relative overflow-hidden"
                    >
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#64748b] ml-1">Name</label>
                                    <input 
                                        name="name" 
                                        type="text" 
                                        placeholder="John Doe" 
                                        required 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-dark/10 transition-all duration-300"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[#64748b] ml-1">Email</label>
                                    <input 
                                        name="email" 
                                        type="email" 
                                        placeholder="john@example.com" 
                                        required 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-dark/10 transition-all duration-300"
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#64748b] ml-1">Subject</label>
                                <input 
                                    name="title" 
                                    type="text" 
                                    placeholder="Project Inquiry" 
                                    required 
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-dark/10 transition-all duration-300"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#64748b] ml-1">Message</label>
                                <textarea 
                                    name="message" 
                                    rows="5" 
                                    placeholder="Your message here..." 
                                    required 
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-dark/10 transition-all duration-300 resize-none"
                                ></textarea>
                            </div>

                            <AnimatePresence>
                                {submitStatus === 'success' && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl flex items-center gap-3"
                                    >
                                        <CheckCircle size={20} /> Message sent successfully!
                                    </motion.div>
                                )}
                                {submitStatus === 'error' && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl flex items-center gap-3"
                                    >
                                        <AlertCircle size={20} /> Something went wrong. Please try again.
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                        
                        {/* Decorative background glow */}
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary-dark/10 blur-[100px] -z-0"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
