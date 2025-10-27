import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function DoubtResolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.4, rootMargin: '-50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="doubt-resolution-section"
      className="relative"
      style={{
        background: 'linear-gradient(180deg, #0F0F0F 0%, #111111 100%)',
        paddingTop: '0px', // No gap from previous section
        paddingBottom: '120px'
      }}
    >
      {/* Vertical Timeline Line - continues from previous section */}
      <div 
        className="absolute left-0 top-0 w-0.5"
        style={{
          height: '100%',
          left: 'calc((100% - 1280px) / 2 + 52px)', // Same alignment as previous section
          zIndex: 10
        }}
      >
        {/* Dotted line above current section */}
        <div 
          className="w-full"
          style={{
            height: '60px',
            background: '#FF6B35',
            backgroundImage: 'repeating-linear-gradient(to bottom, #FF6B35 0, #FF6B35 6px, transparent 6px, transparent 12px)',
            opacity: isVisible ? 0.6 : 0.6
          }}
        />
        
        {/* Solid line for current section */}
        <div 
          className="w-full bg-orange-500 transition-all duration-500"
          style={{
            height: '120px',
            opacity: isVisible ? 1 : 0.6
          }}
        />
        
        {/* Dotted line below current section */}
        <div 
          className="w-full"
          style={{
            height: 'calc(100% - 180px)',
            background: '#FF6B35',
            backgroundImage: 'repeating-linear-gradient(to bottom, #FF6B35 0, #FF6B35 6px, transparent 6px, transparent 12px)',
            opacity: isVisible ? 0.6 : 0.6
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ paddingTop: '80px' }}>
        {/* Timeline Header with icon and label */}
        <div className="flex items-center mb-16">
          <div 
            className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center shadow-lg mr-4 transition-all duration-500"
            style={{ 
              transform: isVisible ? 'scale(1.1)' : 'scale(1)',
              boxShadow: isVisible ? '0 0 20px rgba(255, 107, 53, 0.4)' : '0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <MessageCircle className="h-5 w-5 text-white" />
          </div>
          <motion.h3 
            className="text-white"
            style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontSize: '18px',
              fontWeight: '500'
            }}
            animate={{
              opacity: isVisible ? 1 : 0.6,
              color: isVisible ? '#FFFFFF' : '#9CA3AF'
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            Always available when you get stuck
          </motion.h3>
        </div>

        {/* Two-column layout matching the previous section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-8">
            {/* Main highlighted text in yellow */}
            <motion.h2 
              className="leading-tight"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '44px',
                fontWeight: '700',
                color: '#FFB800',
                lineHeight: '1.2'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.6,
                y: isVisible ? 0 : 20
              }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            >
              Resolve doubts any time through chat, voice notes or calling.
            </motion.h2>

            {/* Sub-highlighted line in white with orange number emphasis */}
            <motion.h3 
              className="leading-tight"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '30px',
                fontWeight: '600',
                color: '#FFFFFF',
                lineHeight: '1.3'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.6,
                y: isVisible ? 0 : 20
              }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
            >
              <span className="text-orange-500">500+</span> dedicated Teaching Assistants to resolve your doubts quickly
            </motion.h3>

            {/* Final subtext in dim gray */}
            <motion.p 
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '23px',
                color: '#8A8A8A',
                fontWeight: '400'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.4,
                y: isVisible ? 0 : 20
              }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
            >
              5/5 rating for 90% doubt resolutions
            </motion.p>
          </div>

          {/* Right Column - Visual/Graphic placeholder */}
          <motion.div 
            className="bg-gray-800 rounded-2xl p-8 h-80 flex items-center justify-center"
            animate={{
              opacity: isVisible ? 1 : 0.6,
              scale: isVisible ? 1 : 0.95
            }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 }}
          >
            <div className="text-center space-y-4">
              <MessageCircle className="h-16 w-16 text-orange-500 mx-auto" />
              <p className="text-gray-400">
                Chat & Voice Support Illustration
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}