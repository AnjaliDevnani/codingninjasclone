import { useState } from "react";
import { 
  TrendingUp, 
  Users, 
  Award, 
  Target, 
  Clock, 
  Star, 
  Check, 
  X, 
  Download, 
  MessageCircle, 
  Phone, 
  Code,
  Briefcase,
  BookOpen,
  ChevronRight,
  Play,
  Calendar,
  Globe,
  Zap,
  ArrowUpRight,
  ArrowRight,
  Rocket,
  BarChart3,
  CheckCircle
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ImpactTimeline } from "./ImpactTimeline";
import { WhyUsSection } from "./WhyUsSection";
import { CodingNinjasAdvantage } from "./CodingNinjasAdvantage";
import { ScrollProgressLine } from "./ScrollProgressLine";
import { DoubtResolutionSection } from "./DoubtResolutionSection";
import { MentorshipSessionsSection } from "./MentorshipSessionsSection";
import { LearnByDoingSection } from "./LearnByDoingSection";
import { TenXUnlockSection } from "./TenXUnlockSection";
import { FacultySection } from "./FacultySection";
import { SpotlightSection } from "./SpotlightSection";
import { NSdcCertificationSection } from "./NSdcCertificationSection";
import { Footer } from "./Footer";
import { AnimatedBrandingFooter } from "./AnimatedBrandingFooter";

interface HomePageProps {
  onCourseSelect: (courseId: string) => void;
}

// Course data with categories
const coursesData = {
  dataAnalytics: [
    {
      id: "da-1",
      title: "Professional Certification in Data Analytics with GenAI",
      institution: "Vishlesan i-hub, IIT Patna",
      duration: "6 months",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTQ5ODE2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Data Analytics"
    },
    {
      id: "da-2",
      title: "PG Certification in Data Analytics with GenAI",
      institution: "E&ICT Academy, IIT Guwahati",
      duration: "6 months",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFuYWx5dGljcyUyMGRhdGF8ZW58MXx8fHwxNzU5NDk4MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Data Analytics"
    },
    {
      id: "da-3",
      title: "Data Analytics Job Bootcamp with GenAI",
      institution: "Coding Ninjas",
      duration: "6 months",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwY291cnNlfGVufDF8fHx8MTc1OTQ5ODE2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Data Analytics"
    }
  ],
  generativeAI: [
    {
      id: "ai-1",
      title: "Generative AI Bootcamp",
      institution: "Coding Ninjas",
      duration: "6 months",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1745674684539-d90293d659a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYWl8ZW58MXx8fHwxNzU5NDI3NzM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Generative AI"
    }
  ],
  dataScience: [
    {
      id: "ds-1",
      title: "Data Science & ML Program",
      institution: "Coding Ninjas",
      duration: "6 months",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1637855195094-992d3d578f42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGNvdXJzZSUyMG9ubGluZXxlbnwxfHx8fDE3NTk0OTgxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Data Science"
    }
  ],
  fullStack: [
    {
      id: "fs-1",
      title: "Full Stack Development",
      institution: "Coding Ninjas",
      duration: "6 months",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTk0MDM5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Full Stack"
    }
  ]
};

export function HomePage({ onCourseSelect }: HomePageProps) {
  const [activeTab, setActiveTab] = useState("All");
  const [testimonialTab, setTestimonialTab] = useState("NonTech");

  // Get filtered courses based on active tab
  const getFilteredCourses = () => {
    if (activeTab === "All") {
      return [
        ...coursesData.dataAnalytics,
        ...coursesData.generativeAI,
        ...coursesData.dataScience,
        ...coursesData.fullStack
      ];
    } else if (activeTab === "Data Analytics") {
      return coursesData.dataAnalytics;
    } else if (activeTab === "Generative AI") {
      return coursesData.generativeAI;
    } else if (activeTab === "Data Science") {
      return coursesData.dataScience;
    } else if (activeTab === "Full Stack") {
      return coursesData.fullStack;
    }
    return [];
  };

  const filteredCourses = getFilteredCourses();

  return (
    <div className="w-full">
      {/* Scroll Progress Line */}
      <ScrollProgressLine />
      
      {/* 1. Hero Section */}
      <section className="bg-[rgb(12,12,12)] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl font-bold text-[rgb(228,231,245)] leading-tight">
                  Get the tech career you deserve. <span className="text-orange-600">Faster.</span>
                </h1>
              
              </div>

              {/* Stats */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[rgb(245,245,245)] text-[20px] font-normal">128% average hike via our placement cell</div>
      
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[rgb(255,255,255)] text-[20px] font-normal">1.5 Lac+ learners cracked top tech companies</div>
                    
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-[10px] flex items-center justify-center">
                    <Award className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[rgb(255,255,255)] text-[20px] font-normal">1,400+ alumni in MAANG & 103 unicorn startups</div>
                    
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Lead Form */}
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Find your perfect course</h3>
              
              <div className="space-y-6">
                <div>
                  <Label className="text-base mb-3 block">Experience</Label>
                  <RadioGroup defaultValue="working-technical" className="space-y-2">
  {[
    { id: "working-technical", label: "Working Professional - Technical Roles" },
    { id: "working-nontech", label: "Working Professional - Non Technical" },
    { id: "college-final", label: "College Student - Final Year" },
    { id: "college-prefinal", label: "College Student - 1st to Pre-final Year" },
    { id: "others", label: "Others" },
  ].map((option) => (
    <div
      key={option.id}
      className="flex items-center space-x-2 hover:bg-orange-50/30 p-1.5 rounded-md transition"
    >
      <RadioGroupItem
        id={option.id}
        value={option.id}
        className="
          w-4 h-4 border border-gray-400 rounded-full
          data-[state=checked]:border-orange-600
          data-[state=checked]:bg-orange-600
          data-[state=checked]:ring-2 data-[state=checked]:ring-orange-200
          transition-all duration-200 ease-in-out
          hover:border-orange-500 hover:ring-1 hover:ring-orange-100
          focus:outline-none focus:ring-1 focus:ring-orange-300
        "
      />
      <Label
        htmlFor={option.id}
        className="text-[15px] text-gray-900 font-medium cursor-pointer hover:text-orange-600 leading-none"
      >
        {option.label}
      </Label>
    </div>
  ))}
</RadioGroup>



                </div>

                <div>
                  <Label htmlFor="interest" className="text-base mb-2 block">Select topic of interest</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your option/choices" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="data-science">Data Science</SelectItem>
                      <SelectItem value="full-stack">Full Stack Development</SelectItem>
                      <SelectItem value="data-analytics">Data Analytics</SelectItem>
                      <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
                      <SelectItem value="generative-ai">Generative AI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-base mb-2 block">Full Name *</Label>
                    <Input id="name" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-base mb-2 block">Phone Number *</Label>
                    <Input id="phone" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-base mb-2 block">Email Address *</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                </div>

                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg">
                  Find your course
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  By submitting this form, you agree to our Terms & Conditions and Privacy Policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Courses Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">OUR COURSES</h2>
            <p className="text-xl text-gray-600">Choose from our comprehensive range of industry-focused programs</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsContent value={activeTab} className="space-y-12">
              {/* Working Professionals */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">For Working Professionals</h3>
                
                {/* Category Bar - moved below "For Working Professionals" */}
                <div className="mb-8">
                  <TabsList className="grid w-full grid-cols-5 max-w-5xl mx-auto bg-white border border-gray-200 h-auto p-1 overflow-x-auto">
                    <TabsTrigger 
                      value="All"
                      className="data-[state=active]:bg-orange-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 ease-in-out rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
                    >
                      All
                    </TabsTrigger>
                    <TabsTrigger 
                      value="Data Analytics"
                      className="data-[state=active]:bg-orange-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 ease-in-out rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
                    >
                      Data Analytics
                    </TabsTrigger>
                    <TabsTrigger 
                      value="Generative AI"
                      className="data-[state=active]:bg-orange-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 ease-in-out rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
                    >
                      Generative AI
                    </TabsTrigger>
                    <TabsTrigger 
                      value="Data Science"
                      className="data-[state=active]:bg-orange-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 ease-in-out rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
                    >
                      Data Science
                    </TabsTrigger>
                    <TabsTrigger 
                      value="Full Stack"
                      className="data-[state=active]:bg-orange-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 ease-in-out rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
                    >
                      Full Stack
                    </TabsTrigger>
                  </TabsList>
                </div>

                <div className="grid md:grid-cols-3 gap-8 course-fade-in">
                  {filteredCourses.map((course) => (
                    <Card key={course.id} className="group hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-0">
                        <div className="relative">
                          <ImageWithFallback
                            src={course.image}
                            alt={course.title}
                            className="w-full h-48 object-cover"
                          />
                          <Badge className="absolute top-4 right-4 bg-orange-600">{course.duration}</Badge>
                        </div>
                        <div className="p-6 space-y-4">
                          <h4 className="text-xl font-bold text-gray-900">{course.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{course.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Target className="h-4 w-4" />
                              <span>{course.level}</span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <BookOpen className="h-5 w-5 text-orange-600" />
                            <Code className="h-5 w-5 text-orange-600" />
                            <Briefcase className="h-5 w-5 text-orange-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* College Students */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">For College Students</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <Card className="group hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                          <Code className="h-12 w-12 text-gray-400" />
                        </div>
                        <Badge className="absolute top-4 right-4 bg-orange-600">6 months</Badge>
                      </div>
                      <div className="p-6 space-y-4">
                        <h4 className="text-xl font-bold text-gray-900">DSA & Programming</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>6 months</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Target className="h-4 w-4" />
                            <span>Beginner</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <BookOpen className="h-5 w-5 text-orange-600" />
                          <Code className="h-5 w-5 text-orange-600" />
                          <Briefcase className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                          <Globe className="h-12 w-12 text-gray-400" />
                        </div>
                        <Badge className="absolute top-4 right-4 bg-orange-600">6 months</Badge>
                      </div>
                      <div className="p-6 space-y-4">
                        <h4 className="text-xl font-bold text-gray-900">Web Development Basics</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>6 months</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Target className="h-4 w-4" />
                            <span>Beginner</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <BookOpen className="h-5 w-5 text-orange-600" />
                          <Code className="h-5 w-5 text-orange-600" />
                          <Briefcase className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                          <Zap className="h-12 w-12 text-gray-400" />
                        </div>
                        <Badge className="absolute top-4 right-4 bg-orange-600">6 months</Badge>
                      </div>
                      <div className="p-6 space-y-4">
                        <h4 className="text-xl font-bold text-gray-900">Python for Beginners</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>6 months</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Target className="h-4 w-4" />
                            <span>Beginner</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <BookOpen className="h-5 w-5 text-orange-600" />
                          <Code className="h-5 w-5 text-orange-600" />
                          <Briefcase className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* 3. Impact / Stats Timeline Section */}
      <ImpactTimeline />

      {/* 4. Why Us Section */}
      <WhyUsSection />

      {/* 5. The Coding Ninjas Advantage Section */}
      <CodingNinjasAdvantage />

      {/* 6. Top Companies Section */}
      <section 
        className="relative py-20"
        style={{
          background: 'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 70%, #FFF2E6 100%)',
          paddingTop: '80px',
          paddingBottom: '100px'
        }}
      >
        {/* Background Hills Illustration */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-32 opacity-20"
          style={{
            background: `
              linear-gradient(
                to top,
                #FF6600 0%,
                rgba(255, 102, 0, 0.3) 30%,
                rgba(255, 102, 0, 0.1) 60%,
                transparent 100%
              )
            `,
            clipPath: 'polygon(0 100%, 0 60%, 15% 45%, 30% 50%, 45% 35%, 60% 45%, 75% 30%, 90% 40%, 100% 25%, 100% 100%)'
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header with Title and Download Link */}
          <div className="relative flex justify-center items-center mb-16">
            <h2 
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Our Ninjas at top tech companies
            </h2>
            <a 
              href="#" 
              className="absolute right-0 group flex items-center space-x-2 transition-all duration-300 hover:underline"
              style={{ 
                color: '#FF6600',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '500',
                fontSize: '15px'
              }}
            >
              <Download className="h-4 w-4" />
              <span>Download placement report</span>
            </a>
          </div>

          {/* Alumni Cards - Scrolling Animation */}
          <div className="relative overflow-hidden">
            <div className="flex space-x-6 animate-scroll">
              {/* First set of alumni cards */}
              {[
                { name: "Rahul Sharma", company: "Google", role: "Software Engineer", avatar: "RS" },
                { name: "Priya Singh", company: "Amazon", role: "SDE-2", avatar: "PS" },
                { name: "Amit Kumar", company: "Microsoft", role: "Software Developer", avatar: "AK" },
                { name: "Sneha Patel", company: "Facebook", role: "Frontend Engineer", avatar: "SP" },
                { name: "Vikash Gupta", company: "Netflix", role: "Full Stack Developer", avatar: "VG" },
                { name: "Ananya Das", company: "Apple", role: "iOS Developer", avatar: "AD" },
                { name: "Rohit Mehta", company: "AWS", role: "Cloud Engineer", avatar: "RM" },
                { name: "Kavya Reddy", company: "Citibank", role: "Software Engineer", avatar: "KR" },
                { name: "Arjun Joshi", company: "Optum", role: "Backend Developer", avatar: "AJ" },
                { name: "Pooja Agarwal", company: "Uber", role: "Product Engineer", avatar: "PA" },
                { name: "Ravi Tiwari", company: "Adobe", role: "Software Engineer", avatar: "RT" },
                { name: "Divya Shah", company: "Goldman Sachs", role: "Technology Analyst", avatar: "DS" }
              ].map((person, index) => (
                <div key={`first-${index}`} className="flex-shrink-0 w-48">
                  <div 
                    className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
                    style={{
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    {/* Profile Avatar */}
                    <div className="flex justify-center mb-3">
                      <div 
                        className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md"
                      >
                        <span className="text-white font-bold text-lg">{person.avatar}</span>
                      </div>
                    </div>
                    
                    {/* Company Name */}
                    <h3 
                      className="text-center font-bold text-gray-900 mb-1"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '16px'
                      }}
                    >
                      {person.company}
                    </h3>
                    
                    {/* Role Description */}
                    <p 
                      className="text-center text-sm"
                      style={{ 
                        color: '#6B6B6B',
                        fontFamily: 'Poppins, sans-serif'
                      }}
                    >
                      {person.role}
                    </p>
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {[
                { name: "Rahul Sharma", company: "Google", role: "Software Engineer", avatar: "RS" },
                { name: "Priya Singh", company: "Amazon", role: "SDE-2", avatar: "PS" },
                { name: "Amit Kumar", company: "Microsoft", role: "Software Developer", avatar: "AK" },
                { name: "Sneha Patel", company: "Facebook", role: "Frontend Engineer", avatar: "SP" },
                { name: "Vikash Gupta", company: "Netflix", role: "Full Stack Developer", avatar: "VG" },
                { name: "Ananya Das", company: "Apple", role: "iOS Developer", avatar: "AD" },
                { name: "Rohit Mehta", company: "AWS", role: "Cloud Engineer", avatar: "RM" },
                { name: "Kavya Reddy", company: "Citibank", role: "Software Engineer", avatar: "KR" },
                { name: "Arjun Joshi", company: "Optum", role: "Backend Developer", avatar: "AJ" },
                { name: "Pooja Agarwal", company: "Uber", role: "Product Engineer", avatar: "PA" },
                { name: "Ravi Tiwari", company: "Adobe", role: "Software Engineer", avatar: "RT" },
                { name: "Divya Shah", company: "Goldman Sachs", role: "Technology Analyst", avatar: "DS" }
              ].map((person, index) => (
                <div key={`second-${index}`} className="flex-shrink-0 w-48">
                  <div 
                    className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
                    style={{
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    {/* Profile Avatar */}
                    <div className="flex justify-center mb-3">
                      <div 
                        className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md"
                      >
                        <span className="text-white font-bold text-lg">{person.avatar}</span>
                      </div>
                    </div>
                    
                    {/* Company Name */}
                    <h3 
                      className="text-center font-bold text-gray-900 mb-1"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '16px'
                      }}
                    >
                      {person.company}
                    </h3>
                    
                    {/* Role Description */}
                    <p 
                      className="text-center text-sm"
                      style={{ 
                        color: '#6B6B6B',
                        fontFamily: 'Poppins, sans-serif'
                      }}
                    >
                      {person.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Stories from people like you Section */}
      <section 
        id="stories-section"
        className="relative"
        style={{
          background: '#0F0F0F',
          paddingTop: '80px',
          paddingBottom: '80px'
        }}
      >
        {/* Orange vertical line */}
        <div 
          className="absolute left-0 top-0 w-0.5"
          style={{
            background: '#FF6600',
            height: '120px',
            left: 'calc((100% - 1280px) / 2 + 32px)',
            zIndex: 10
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 
              className="text-white"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '20px',
                fontWeight: '600'
              }}
            >
              Stories from people like you
            </h2>
            <a 
              href="#" 
              className="group flex items-center space-x-1 transition-all duration-300 hover:underline"
              style={{ 
                color: '#FF6600',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '500',
                fontSize: '14px'
              }}
            >
              <span>Read all success stories</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { id: 'nontech', label: 'Non tech to tech', active: true },
              { id: 'service', label: 'Service to product', active: false },
              { id: 'tier', label: 'Tier 2/3 colleges', active: false },
              { id: 'bootcamp', label: 'Job Bootcamp', active: false },
              { id: 'upskilling', label: 'Upskilling Courses', active: false }
            ].map((filter) => (
              <button
                key={filter.id}
                className={`px-4 py-2 rounded-full border text-sm transition-all duration-300 ${
                  filter.active
                    ? 'text-white border-orange-600'
                    : 'text-white border-gray-600 hover:border-orange-600'
                }`}
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '13px',
                  fontWeight: '400',
                  backgroundColor: filter.active ? '#FF6600' : 'transparent'
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

       {/* Testimonial Cards - Draggable Carousel */}
<Carousel 
  opts={{
    align: "start",
    loop: false,
  }}
  className="w-full mb-10"
>
  <CarouselContent className="-ml-6">
    {[
      {
        name: "Prerna Aggarwal",
        role: "From non tech background, Prerna is Founder at Atal",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1e1?w=80&h=80&fit=crop&crop=face",
        testimonial: "From a non-tech background to setting up my own tech startup, the foundation that I needed was all provided by Coding Ninjas.",
        company: "Atal"
      },
      {
        name: "Chirag Gupta Nara",
        role: "Chirag Gupta Nara got Job at Microsoft High School.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        testimonial: "The course material and the approach that the instructors had, made programming very easy. I could study with great convenience and comfort.",
        company: "Microsoft"
      },
      {
        name: "Calling a lifeline 'was great'",
        role: "Sourabh describes our instructor, 'the best teacher' which",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
        testimonial: "Really helped me in understanding the concepts that I needed to get a job. Instructors were supportive throughout my journey.",
        company: "Adobe"
      },
      {
        name: "Arjun Mehta",
        role: "Product Manager at Google after career transition",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
        testimonial: "The comprehensive curriculum and hands-on projects helped me transition from a non-tech role to becoming a Product Manager at Google.",
        company: "Google"
      },
      {
        name: "Sneha Kapoor",
        role: "Data Scientist at Amazon, IIT Delhi graduate",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
        testimonial: "The advanced ML courses and mentor support were exceptional. Got placed at Amazon with a significant package increase.",
        company: "Amazon"
      }
    ].map((testimonial, index) => (
      <CarouselItem key={index} className="pl-6 md:basis-1/2 lg:basis-1/3">
        <div
          className="p-5 rounded-lg relative h-full"
          style={{
            background: '#1F1F1F',
            borderRadius: '8px'
          }}
        >
          {/* Profile Image */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <ImageWithFallback 
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Name and Role */}
          <div className="text-center mb-4">
            <h3 
              className="text-white mb-2"
              style={{ fontFamily: 'Poppins, sans-serif', fontSize: '15px', fontWeight: '600', lineHeight: '1.3' }}
            >
              {testimonial.name}
            </h3>
            <p 
              className="text-sm leading-tight"
              style={{ color: '#AAAAAA', fontFamily: 'Poppins, sans-serif', fontSize: '12px', lineHeight: '1.4' }}
            >
              {testimonial.role}
            </p>
          </div>

          {/* Testimonial Text */}
          <p 
            className="text-white text-center mb-6"
            style={{ fontSize: '13px', lineHeight: '1.5', fontFamily: 'Poppins, sans-serif', color: '#E5E5E5' }}
          >
            {testimonial.testimonial}
          </p>

          {/* Company Logo */}
          <div className="absolute bottom-4 right-4">
            <div 
              className="w-10 h-6 rounded flex items-center justify-center"
              style={{ backgroundColor: '#333333', fontSize: '10px', color: '#AAAAAA' }}
            >
              {testimonial.company}
            </div>
          </div>
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  {/* Navigation Arrows */}
  <CarouselPrevious 
    className="hidden md:flex -left-4 bg-orange-600 hover:bg-orange-700 text-white border-none"
    style={{ 
      boxShadow: '0 4px 12px rgba(255, 102, 0, 0.4)'
    }}
  />
  <CarouselNext 
    className="hidden md:flex -right-4 bg-orange-600 hover:bg-orange-700 text-white border-none"
    style={{ 
      boxShadow: '0 4px 12px rgba(255, 102, 0, 0.4)'
    }}
  />
</Carousel>

          {/* Pagination dots */}
          <div className="flex justify-center mb-8">
            <div className="flex space-x-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-16">
            <Button 
              className="px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-600/25"
              style={{
                background: '#FF6600',
                color: 'white',
                fontSize: '15px',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '500'
              }}
            >
              <span>Explore offerings</span>
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Trusted by learners section */}
          <div className="text-center">
            <h3 
              className="mb-6"
              style={{ 
                color: '#AAAAAA',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '500',
                fontSize: '16px'
              }}
            >
              Trusted by learners
            </h3>
            
            <div className="flex justify-center items-center flex-wrap gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">f</span>
                </div>
                <div className="text-left">
                  <div className="text-white font-medium text-sm">4.6 ★</div>
                  <div className="text-gray-400 text-xs">1k+ reviews</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-black text-xs font-bold">G</span>
                </div>
                <div className="text-left">
                  <div className="text-white font-medium text-sm">4.7 ★</div>
                  <div className="text-gray-400 text-xs">2300+ reviews</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="text-left">
                  <div className="text-white font-medium text-sm">4.8 ★</div>
                  <div className="text-gray-400 text-xs">Course rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. A 3-stage learning model to turn you into a Coding Ninja */}
      <section 
        id="learning-model-section"
        className="relative"
        style={{
          background: 'linear-gradient(180deg, #F8FCFC 0%, #FFFFFF 100%)',
          paddingTop: '120px',
          paddingBottom: '100px'
        }}
      >
        {/* Vertical dotted connector line */}
        <div 
          className="absolute left-0 top-0 w-0.5 h-20"
          style={{
            background: '#B7E0D9',
            backgroundImage: 'repeating-linear-gradient(to bottom, #B7E0D9 0, #B7E0D9 6px, transparent 6px, transparent 12px)',
            left: 'calc((100% - 1280px) / 2 + 52px)', // Align with icon
            zIndex: 10
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header with icon and title */}
          <div className="flex items-center mb-16">
            <div 
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mr-4"
              style={{ border: '1px solid #E5E5E5' }}
            >
              <Rocket className="h-5 w-5 text-gray-700" />
            </div>
            <h2 
              className="text-gray-900"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontSize: '23px',
                fontWeight: '700',
                color: '#0F0F0F'
              }}
            >
              A 3-stage learning model to turn you into a Coding Ninja
            </h2>
          </div>

          {/* Two-column layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Three Stages */}
            <div className="space-y-8">
              {/* Stage 1: Learn */}
              <div className="pb-8 border-b border-gray-200">
                <h3 
                  className="text-gray-900 mb-3"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#0F0F0F'
                  }}
                >
                  Learn
                </h3>
                <p 
                  className="leading-relaxed"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '15px',
                    color: '#666666',
                    lineHeight: '1.6'
                  }}
                >
                  Experience seamless learning with problem-solving modules, leaderboard and awards.
                </p>
              </div>

              {/* Stage 2: Excel */}
              <div className="pb-8 border-b border-gray-200">
                <h3 
                  className="text-gray-900 mb-3"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#0F0F0F'
                  }}
                >
                  <span style={{ color: '#4F9EF8' }}>Excel</span>
                </h3>
                <p 
                  className="leading-relaxed"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '15px',
                    color: '#666666',
                    lineHeight: '1.6'
                  }}
                >
                  Track your skill level and make meaningful progress for you to grow.
                </p>
              </div>

              {/* Stage 3: Standout */}
              <div>
                <h3 
                  className="text-gray-900 mb-3"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '18px',
                    fontWeight: '700'
                  }}
                >
                  <span style={{ color: '#FF6600' }}>Standout</span>
                </h3>
                <p 
                  className="leading-relaxed"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '15px',
                    color: '#666666',
                    lineHeight: '1.6'
                  }}
                >
                  Standout to recruiters, showcase ratings, get feedback and interview insights.
                </p>
              </div>
            </div>

            {/* Right Column - Dashboard Illustration */}
            <div className="lg:pl-8">
              <div 
                className="bg-white p-8 rounded-2xl shadow-lg"
                style={{ 
                  borderRadius: '16px',
                  boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #F0F0F0'
                }}
              >
                {/* Dashboard Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 
                      className="text-gray-900"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '16px',
                        fontWeight: '600'
                      }}
                    >
                      Your Progress Dashboard
                    </h4>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span 
                        className="text-green-600"
                        style={{ 
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}
                      >
                        Personalized company preparation
                      </span>
                    </div>
                  </div>
                  
                  {/* Performance Chart */}
                  <div className="relative h-24 bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="flex items-end h-full space-x-2">
                      {[40, 65, 45, 80, 70, 90, 85].map((height, index) => (
                        <div
                          key={index}
                          className="bg-blue-500 rounded-t"
                          style={{ 
                            height: `${height}%`,
                            width: '12px',
                            opacity: index === 6 ? 1 : 0.6
                          }}
                        />
                      ))}
                    </div>
                    <div className="absolute top-2 right-2">
                      <BarChart3 className="h-4 w-4 text-blue-500" />
                    </div>
                  </div>
                </div>

                {/* Contest Rating */}
                <div className="mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-orange-800"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '13px',
                        fontWeight: '600'
                      }}
                    >
                      Showcase your contest ratings
                    </span>
                    <div 
                      className="bg-orange-600 text-white px-2 py-1 rounded text-xs"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      1847
                    </div>
                  </div>
                </div>

                {/* Course Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h5 
                      className="text-blue-800 mb-1"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}
                    >
                      Rated contest
                    </h5>
                    <p 
                      className="text-blue-600"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '11px'
                      }}
                    >
                      (Weekend)
                    </p>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <h5 
                      className="text-green-800 mb-1"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}
                    >
                      Popular interview
                    </h5>
                    <p 
                      className="text-green-600"
                      style={{ 
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '11px'
                      }}
                    >
                      experience
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Always available when you get stuck Section */}
      <DoubtResolutionSection />

      {/* 10. 1:1 Mentorship Sessions */}
      <MentorshipSessionsSection />

      {/* 11. Learn by Doing Section */}
      <LearnByDoingSection />

      {/* 12. 10X Unlock Section */}
      <TenXUnlockSection />

      {/* 13. Faculty Section */}
      <FacultySection />

      {/* 14. Spotlight Section */}
      <SpotlightSection />

      {/* 15. NSDC Certification Section */}
      <NSdcCertificationSection />

      {/* 16. Footer - Complete Footer with all information */}
      <Footer />

      {/* 17. Shining "Coding Ninjas" Text - FINAL ELEMENT ON PAGE */}
      <AnimatedBrandingFooter />
    </div>
  );
}