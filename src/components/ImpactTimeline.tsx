import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Calendar, Users, Briefcase, Medal, TrendingUp } from "lucide-react";

const milestones = [
  {
    id: 1,
    number: "9",
    text: "years of transforming tech careers",
    icon: Calendar,
    color: "bg-blue-500"
  },
  {
    id: 2,
    number: "1.5 Lac+",
    text: "learners — cracked dream roles at top tech companies",
    icon: Users,
    color: "bg-green-500"
  },
  {
    id: 3,
    number: "1,400",
    text: "Alumni in MAANG & Unicorns — & more in 103/111 Unicorns",
    icon: Briefcase,
    color: "bg-purple-500"
  },
  {
    id: 4,
    number: "1 Cr+",
    text: "highest CTC — after completing the course",
    icon: Medal,
    color: "bg-yellow-500"
  },
  {
    id: 5,
    number: "128%",
    text: "average hike via placement cell",
    icon: TrendingUp,
    color: "bg-orange-500"
  }
];

export function ImpactTimeline() {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const timelineRect = timelineRef.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      
      // If timeline is not in view, don't update
      if (timelineRect.bottom < 0 || timelineRect.top > window.innerHeight) {
        return;
      }

      let closestMilestone = 0;
      let closestDistance = Infinity;

      milestoneRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const elementCenter = rect.top + rect.height / 2;
          const distance = Math.abs(elementCenter - viewportCenter);
          
          if (distance < closestDistance) {
            closestDistance = distance;
            closestMilestone = index;
          }
        }
      });

      setActiveMilestone(closestMilestone);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section ref={timelineRef} className="relative py-32"
      style={{
        background: 'linear-gradient(to bottom, #0B0D13, #0E0F14)'
      }}>
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      {/* Soft inner glow */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)'
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Timeline Container */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-0.5 h-full w-px bg-gray-600"></div>

          {/* Milestones */}
          <div className="space-y-48">
            {milestones.map((milestone, index) => {
              const IconComponent = milestone.icon;
              const isActive = activeMilestone === index;

              return (
                <div
                  key={milestone.id}
                  ref={(el) => (milestoneRefs.current[index] = el)}
                  className="relative flex items-center justify-center"
                >


                  {/* Milestone Content */}
                  <div className="max-w-2xl mx-auto text-center px-8">
                    {/* Icon */}
                    <motion.div
                      className="mb-6 flex justify-center"
                      animate={{
                        scale: isActive ? 1.1 : 0.9,
                        opacity: isActive ? 1 : 0.5,
                      }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <div className={`w-16 h-16 rounded-lg ${milestone.color} flex items-center justify-center ${
                        isActive ? 'shadow-lg' : ''
                      }`}>
                        <IconComponent className={`h-8 w-8 text-white ${
                          isActive ? 'drop-shadow-sm' : ''
                        }`} />
                      </div>
                    </motion.div>

                    {/* Number */}
                    <motion.div
                      className="font-bold mb-4"
                      animate={{
                        fontSize: isActive ? '4.5rem' : '2.25rem',
                        color: isActive ? '#ffffff' : '#9ca3af',
                        scale: isActive ? 1 : 0.85,
                      }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{ lineHeight: 1 }}
                    >
                      {milestone.number}
                    </motion.div>

                    {/* Caption Text */}
                    <motion.p
                      className="max-w-lg mx-auto"
                      animate={{
                        color: isActive ? '#d1d5db' : '#6b7280',
                        opacity: isActive ? 1 : 0.6,
                        scale: isActive ? 1 : 0.9,
                      }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{ 
                        fontSize: isActive ? '1.125rem' : '1rem',
                        lineHeight: 1.5 
                      }}
                    >
                      {milestone.text}
                    </motion.p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}