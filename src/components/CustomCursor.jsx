import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };

        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        window.addEventListener('mousemove', handleMouseMove);
        
        const interactiveElements = document.querySelectorAll('button, a, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    return (
        <motion.div
            animate={{
                x: mousePos.x,
                y: mousePos.y,
                scale: isHovering ? 2 : 1,
            }}
            transition={{
                type: 'spring',
                damping: 25,
                mass: 0.5,
                stiffness: 400
            }}
            className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] hidden lg:block"
            style={{ 
                translateX: '-50%', 
                translateY: '-50%',
            }}
        >
            <div className={`w-full h-full rounded-full border-2 border-white/20 transition-colors duration-500 ${isHovering ? 'bg-primary-dark/10 border-primary-light/40' : 'bg-transparent'}`}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary-light rounded-full"></div>
            
            {/* Glow Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary-dark/20 blur-[60px] rounded-full pointer-events-none -z-10"></div>
        </motion.div>
    );
};

export default CustomCursor;
