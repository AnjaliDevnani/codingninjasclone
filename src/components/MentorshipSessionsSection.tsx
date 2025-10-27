import { useEffect, useRef, useState } from 'react';
import { Monitor, User, FolderOpen } from 'lucide-react';
import { motion } from 'motion/react';

export function MentorshipSessionsSection() {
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

  const mentorshipOptions = [
    {
      title: "Mock Interview",
      description: "Nail coding assessments and technical challenges.",
      subtext: "Gain insights into problem-solving and algorithmic thinking.",
      icon: Monitor,
      bgColor: "#FFE9E3",
      iconColor: "#FF6B35"
    },
    {
      title: "Profile Review",
      description: "Get your portfolio & resume reviewed by industry leaders.",
      subtext: "Focus on different aspects of your job search.",
      icon: User,
      bgColor: "#EAF6FF",
      iconColor: "#2563EB"
    },
    {
      title: "Project Guidance",
      description: "Career counselling with industry experts.",
      subtext: "Get assistance on how to build real-time projects.",
      icon: FolderOpen,
      bgColor: "#FFF8E3",
      iconColor: "#F59E0B"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="mentorship-section"
      className="relative"
      style={{
        background: '#FFFFFF',
        paddingTop: '0px', // No gap from previous section
        paddingBottom: '100px'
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ paddingTop: '100px' }}>
        {/* Timeline Header with icon and label */}
        <div className="flex items-center mb-16">
          <div 
            className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center shadow-lg mr-4 transition-all duration-500"
            style={{ 
              transform: isVisible ? 'scale(1.1)' : 'scale(1)',
              boxShadow: isVisible ? '0 0 20px rgba(255, 107, 53, 0.4)' : '0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <User className="h-5 w-5 text-white" />
          </div>
          <div>
            <motion.h2 
              className="text-gray-900 mb-2"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '24px',
                fontWeight: '600',
                color: '#111111'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.6,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              1:1 Mentorship Sessions
            </motion.h2>
            <motion.p 
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '16px',
                fontWeight: '500',
                color: '#111111'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.6,
              }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            >
              Personalized guidance to prepare you for your interview needs
            </motion.p>
          </div>
        </div>

        {/* 3-column grid layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {mentorshipOptions.map((option, index) => {
            const IconComponent = option.icon;
            
            return (
              <motion.div
                key={option.title}
                className="rounded-xl p-6 shadow-sm"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E5E5',
                  borderRadius: '12px',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                }}
                animate={{
                  opacity: isVisible ? 1 : 0.8,
                  y: isVisible ? 0 : 20
                }}
                transition={{ 
                  duration: 0.3, 
                  ease: "easeOut", 
                  delay: isVisible ? index * 0.1 : 0 
                }}
              >
                {/* Icon with colored background */}
                <div 
                  className="w-16 h-16 rounded-lg flex items-center justify-center mb-6"
                  style={{ backgroundColor: option.bgColor }}
                >
                  <IconComponent 
                    className="h-8 w-8" 
                    style={{ color: option.iconColor }} 
                  />
                </div>

                {/* Title */}
                <h3 
                  className="mb-3"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#111111'
                  }}
                >
                  {option.title}
                </h3>

                {/* Description */}
                <p 
                  className="mb-3"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px',
                    fontWeight: '400',
                    color: '#111111',
                    lineHeight: '1.5'
                  }}
                >
                  {option.description}
                </p>

                {/* Subtext */}
                <p 
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#666666',
                    lineHeight: '1.4'
                  }}
                >
                  {option.subtext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}