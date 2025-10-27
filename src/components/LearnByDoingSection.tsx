import { useEffect, useRef, useState } from 'react';
import { Code } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function LearnByDoingSection() {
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

  // Project thumbnails - using varied project types
  const projectImages = [
    {
      src: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkYXNoYm9hcmQlMjBwcm9qZWN0fGVufDF8fHx8MTc2MTU2OTk4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Dashboard Analytics Project",
      title: "Analytics Dashboard"
    },
    {
      src: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGV8ZW58MXx8fHwxNzYxNTUwOTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Web Development Project",
      title: "Full Stack Web App"
    },
    {
      src: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYxNTMwMDMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Mobile App Development",
      title: "Mobile UI Design"
    },
    {
      src: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NjE0OTAyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Data Science & ML Project",
      title: "Data Visualization"
    },
    {
      src: "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc2MTUwMzAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "E-commerce Website Project",
      title: "E-commerce Platform"
    },
    {
      src: "https://images.unsplash.com/photo-1652696290920-ee4c836c711e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NjE1MDYyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "React JavaScript Project",
      title: "React Application"
    }
  ];

  // Duplicate arrays for continuous scroll
  const leftColumnImages = [...projectImages, ...projectImages];
  const rightColumnImages = [...projectImages.slice().reverse(), ...projectImages.slice().reverse()];

  return (
    <section 
      ref={sectionRef}
      id="learn-by-doing-section"
      className="relative"
      style={{
        background: '#FAFAFA',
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ paddingTop: '120px' }}>
        {/* Timeline Header with icon and label */}
        <div className="flex items-center mb-16">
          <div 
            className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center shadow-lg mr-4 transition-all duration-500"
            style={{ 
              transform: isVisible ? 'scale(1.1)' : 'scale(1)',
              boxShadow: isVisible ? '0 0 20px rgba(255, 107, 53, 0.4)' : '0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            <Code className="h-5 w-5 text-white" />
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            {/* Main heading */}
            <motion.h2 
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '38px',
                fontWeight: '700',
                color: '#1A1A1A',
                lineHeight: '1.2'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.6,
                y: isVisible ? 0 : 20
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              Learn by Doing
            </motion.h2>

            {/* Subtext */}
            <motion.p 
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '21px',
                fontWeight: '400',
                color: '#555555',
                lineHeight: '1.5'
              }}
              animate={{
                opacity: isVisible ? 1 : 0.6,
                y: isVisible ? 0 : 20
              }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            >
              Interesting projects to help you stand out to recruiters.
            </motion.p>
          </div>

          {/* Right Column - Scrolling Project Thumbnails */}
          <motion.div 
            className="relative overflow-hidden rounded-2xl scroll-container"
            style={{
              height: '500px',
              backgroundColor: '#F5F5F5'
            }}
            animate={{
              opacity: isVisible ? 1 : 0.6,
              scale: isVisible ? 1 : 0.95
            }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
          >
            {/* Two columns of scrolling images */}
            <div className="flex h-full gap-4 p-6">
              {/* Left Column - Scrolling Up */}
              <div className="flex-1 overflow-hidden">
                <div className="flex flex-col gap-4 animate-scroll-up">
                  {leftColumnImages.map((image, index) => (
                    <div
                      key={`left-${index}`}
                      className="relative group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-2xl overflow-hidden"
                      style={{ height: '120px' }}
                    >
                      <ImageWithFallback
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-sm px-2 py-1 rounded-tl rounded-tr">
                        {image.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Scrolling Down */}
              <div className="flex-1 overflow-hidden">
                <div className="flex flex-col gap-4 animate-scroll-down">
                  {rightColumnImages.map((image, index) => (
                    <div
                      key={`right-${index}`}
                      className="relative group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-2xl overflow-hidden"
                      style={{ height: '120px' }}
                    >
                      <ImageWithFallback
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-sm px-2 py-1 rounded-tl rounded-tr">
                        {image.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gradient overlays to create fade effect */}
            <div 
              className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, #F5F5F5, transparent)'
              }}
            />
            <div 
              className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, #F5F5F5, transparent)'
              }}
            />
          </motion.div>
        </div>
      </div>


    </section>
  );
}