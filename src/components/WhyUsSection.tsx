import { motion } from "motion/react";
import { MessageCircle, GraduationCap, Briefcase } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    id: 1,
    icon: MessageCircle,
    title: "Fastest 1:1 doubt support",
    iconColor: "text-green-500"
  },
  {
    id: 2,
    icon: GraduationCap,
    title: "Stanford/IIT/MAANG faculty",
    iconColor: "text-purple-500"
  },
  {
    id: 3,
    icon: Briefcase,
    title: "Placement assistance",
    iconColor: "text-orange-500"
  }
];

export function WhyUsSection() {
  return (
    <section className="relative pt-32 pb-0 overflow-hidden"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mt-2 mb-14">
  <motion.h1 
    className="text-9xl sm:text-[10rem] font-extrabold text-transparent bg-gradient-to-b from-white/40 to-white/10 bg-clip-text select-none tracking-tight"
    style={{
      WebkitTextStroke: '2px rgba(255,255,255,0.15)',
      textStroke: '2px rgba(255,255,255,0.15)'
    }}
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    WHY US
  </motion.h1>
</div>


        <div className="grid lg:grid-cols-2 gap-16 items-center">
  {/* Left Side - Mentor Card (no motion) */}
  <div className="flex justify-center lg:justify-end">
    <Card className="bg-gray-800 border-gray-700 shadow-2xl max-w-sm w-full">
      <CardContent className="p-8 text-center">
        <div className="mb-6 relative">
  <video
    className="w-48 h-56 rounded-lg mx-auto object-cover border-2 border-gray-600"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/videos/ankush-singla.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>

        <h3 className="text-2xl font-bold text-orange-400 mb-2">
          Ankush Singla
        </h3>
        <p className="text-gray-300">
          Co-Founder of Coding Ninjas | Mentor
        </p>
      </CardContent>
    </Card>
  </div>

  {/* Right Side - Static Feature Cards (no motion) */}
  <div className="space-y-6">
    {features.map((feature) => {
      const IconComponent = feature.icon;
      return (
        <Card
          key={feature.id}
          className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors duration-300 rounded-lg"
        >
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <IconComponent
                className={`h-6 w-6 ${feature.iconColor} flex-shrink-0`}
              />
              <h4 className="text-xl font-bold text-white">
                {feature.title}
              </h4>
            </div>
          </CardContent>
        </Card>
      );
    })}
  </div>
</div>

      </div>
    </section>
  );
}