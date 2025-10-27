import { useState, useEffect, useRef } from 'react';

interface Section {
  id: string;
  title: string;
}

const sections: Section[] = [
  { id: 'stories-section', title: 'Stories from people like you' },
  { id: 'learning-model-section', title: '3-stage learning model' },
  { id: 'doubt-resolution-section', title: 'Always available when you get stuck' },
  { id: 'mentorship-section', title: '1:1 Mentorship Sessions' },
  { id: 'final-section', title: '10X Unlock learning & success' }
];

export function ScrollProgressLine() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(-1);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sectionElements: HTMLElement[] = [];

    // Find all section elements
    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        sectionElements.push(element);
      }
    });

    // Create intersection observer for each section
    sectionElements.forEach((element, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const rect = entry.boundingClientRect;
              const windowHeight = window.innerHeight;
              
              // Check if section title is in the middle 50% of viewport
              if (rect.top <= windowHeight * 0.6 && rect.bottom >= windowHeight * 0.4) {
                setActiveSection(sections[index].id);
                setActiveSectionIndex(index);
              }
            }
          });
        },
        {
          threshold: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
          rootMargin: '-20% 0px -20% 0px'
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    // Handle scroll for smooth progress line animation
    const handleScroll = () => {
      if (sectionElements.length === 0) return;

      const scrollTop = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Find the current section based on scroll position
      let currentIndex = -1;
      for (let i = 0; i < sectionElements.length; i++) {
        const element = sectionElements[i];
        const rect = element.getBoundingClientRect();
        const elementTop = scrollTop + rect.top;
        
        if (scrollTop + windowHeight * 0.5 >= elementTop) {
          currentIndex = i;
        }
      }

      if (currentIndex !== -1 && currentIndex !== activeSectionIndex) {
        setActiveSection(sections[currentIndex].id);
        setActiveSectionIndex(currentIndex);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check
    handleScroll();

    return () => {
      observers.forEach(observer => observer.disconnect());
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeSectionIndex]);

  // Calculate line position and height
  const getLineStyle = () => {
    const firstSection = document.getElementById(sections[0].id);
    const lastSection = document.getElementById(sections[sections.length - 1].id);
    
    if (!firstSection || !lastSection) return {};

    const firstRect = firstSection.getBoundingClientRect();
    const lastRect = lastSection.getBoundingClientRect();
    const scrollTop = window.pageYOffset;

    const startY = scrollTop + firstRect.top + 60; // Offset for section title
    const endY = scrollTop + lastRect.bottom - 60;
    const totalHeight = endY - startY;

    return {
      top: `${startY}px`,
      height: `${totalHeight}px`
    };
  };

  // Calculate active progress percentage
  const getActiveProgress = () => {
    if (activeSectionIndex === -1) return 0;
    return ((activeSectionIndex + 1) / sections.length) * 100;
  };

  const lineStyle = getLineStyle();
  const activeProgress = getActiveProgress();

  return (
    <div className="fixed right-12 z-40 pointer-events-none">
      {/* Background dotted line */}
      <div
        ref={lineRef}
        className="absolute w-0.5 opacity-50"
        style={{
          ...lineStyle,
          background: `repeating-linear-gradient(
            to bottom,
            #444444 0,
            #444444 8px,
            transparent 8px,
            transparent 16px
          )`
        }}
      />
      
      {/* Active progress line */}
      <div
        className="absolute w-0.5 transition-all duration-500 ease-in-out"
        style={{
          ...lineStyle,
          background: '#FF6600',
          height: `${(activeProgress / 100) * parseFloat(String(lineStyle.height) || '0')}px`,
          transition: 'height 0.4s ease-in-out'
        }}
      />
      
      {/* Section markers */}
      {sections.map((section, index) => {
        const element = document.getElementById(section.id);
        if (!element) return null;

        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset;
        const markerY = scrollTop + rect.top + 60;
        const isActive = activeSectionIndex >= index;

        return (
          <div
            key={section.id}
            className="absolute w-1.5 h-1.5 rounded-full transition-all duration-300 ease-in-out transform -translate-x-1/2"
            style={{
              top: `${markerY}px`,
              left: '1px',
              backgroundColor: isActive ? '#FF6600' : '#555555',
              boxShadow: isActive && activeSectionIndex === index 
                ? '0 0 12px rgba(255, 102, 0, 0.4), 0 0 24px rgba(255, 102, 0, 0.2)' 
                : 'none',
              transform: isActive && activeSectionIndex === index 
                ? 'translateX(-50%) scale(1.3)' 
                : 'translateX(-50%) scale(1)'
            }}
          />
        );
      })}
    </div>
  );
}