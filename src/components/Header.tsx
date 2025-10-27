import { Search, ChevronDown, ChevronRight, Menu, LogOut, BookOpen, BarChart3 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { AuthModal } from "./AuthModal";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');
  const [showProfessionalsDropdown, setShowProfessionalsDropdown] = useState(false);
  const [showStudentsDropdown, setShowStudentsDropdown] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('Data Analytics');

  const handleAuthClick = (tab: 'login' | 'signup') => {
    setAuthModalTab(tab);
    setShowAuthModal(true);
  };

  const professionalsData = {
    domains: ['Data Analytics', 'Full Stack Development', 'Data Structures and Algorithms'],
    certifications: {
      'Data Analytics': {
        title: 'Vishlesan i-hub, IIT Patna',
        subtitle: 'Training and Internship Certification in Data Analytics with GenAI'
      },
      'Full Stack Development': {
        title: 'Full Stack Web Development',
        subtitle: 'Complete MERN Stack Development with Industry Projects'
      },
      'Data Structures and Algorithms': {
        title: 'Advanced DSA Mastery',
        subtitle: 'Comprehensive Data Structures and Algorithms for Interviews'
      }
    }
  };

  const studentsData = {
    domains: ['Programming Fundamentals', 'Data Structures & Algorithms', 'Competitive Programming'],
    courses: {
      'Programming Fundamentals': {
        title: 'Foundation Course in Programming',
        subtitle: 'Learn programming basics with C++, Java, and Python'
      },
      'Data Structures & Algorithms': {
        title: 'DSA Complete Course',
        subtitle: 'Master Data Structures and Algorithms from scratch'
      },
      'Competitive Programming': {
        title: 'Competitive Programming Bootcamp',
        subtitle: 'Excel in coding competitions and technical interviews'
      }
    }
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Side - Logo and Navigation */}
            <div className="flex items-center space-x-8">
              {/* Logo */}
              <div className="flex-shrink-0 cursor-pointer" onClick={() => onNavigate('home')}>
                <h1 className="text-2xl font-bold text-orange-600">
                  Coding<span className="text-gray-900">Ninjas</span>
                </h1>
              </div>

              {/* Main Navigation */}
              <nav className="hidden md:flex items-center space-x-6">
                {/* For Working Professionals Dropdown */}
                <div 
                  className="relative"
                  onMouseEnter={() => setShowProfessionalsDropdown(true)}
                  onMouseLeave={() => setShowProfessionalsDropdown(false)}
                >
                  <button className="flex items-center space-x-1 text-gray-900 hover:text-orange-600 font-medium transition-colors">
                    <span>For working professionals</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  {showProfessionalsDropdown && (
                    <div className="absolute top-full left-0 w-screen max-w-4xl bg-[#FAFAFA] rounded-xl shadow-lg z-50 mt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-6">
                        <div className="grid grid-cols-2 gap-8">
                          {/* Left Column - Domain */}
                          <div>
                            <h3 className="font-bold text-gray-900 mb-4">Domain</h3>
                            <div className="space-y-2">
                              {professionalsData.domains.map((domain) => (
                                <button
                                  key={domain}
                                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                                    selectedDomain === domain 
                                      ? 'bg-gray-200 text-gray-900' 
                                      : 'hover:bg-gray-200 text-gray-700'
                                  }`}
                                  onMouseEnter={() => setSelectedDomain(domain)}
                                  onClick={() => onNavigate('courses')}
                                >
                                  <span className="font-medium">{domain}</span>
                                  <ChevronRight className="h-4 w-4" />
                                </button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Right Column - Certification */}
                          <div>
                            <h3 className="font-bold text-gray-600 mb-4">Certification</h3>
                            <div className="space-y-4">
                              <div className="p-4 bg-white rounded-lg border border-gray-200">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                  {professionalsData.certifications[selectedDomain as keyof typeof professionalsData.certifications]?.title}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {professionalsData.certifications[selectedDomain as keyof typeof professionalsData.certifications]?.subtitle}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* For College Students Dropdown */}
                <div 
                  className="relative"
                  onMouseEnter={() => setShowStudentsDropdown(true)}
                  onMouseLeave={() => setShowStudentsDropdown(false)}
                >
                  <button className="flex items-center space-x-1 text-gray-900 hover:text-orange-600 font-medium transition-colors">
                    <span>For College Students</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  {showStudentsDropdown && (
                    <div className="absolute top-full left-0 w-screen max-w-4xl bg-[#FAFAFA] rounded-xl shadow-lg z-50 mt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="p-6">
                        <div className="grid grid-cols-2 gap-8">
                          {/* Left Column - Domain */}
                          <div>
                            <h3 className="font-bold text-gray-900 mb-4">Domain</h3>
                            <div className="space-y-2">
                              {studentsData.domains.map((domain) => (
                                <button
                                  key={domain}
                                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                                    selectedDomain === domain 
                                      ? 'bg-gray-200 text-gray-900' 
                                      : 'hover:bg-gray-200 text-gray-700'
                                  }`}
                                  onMouseEnter={() => setSelectedDomain(domain)}
                                  onClick={() => onNavigate('courses')}
                                >
                                  <span className="font-medium">{domain}</span>
                                  <ChevronRight className="h-4 w-4" />
                                </button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Right Column - Courses */}
                          <div>
                            <h3 className="font-bold text-gray-600 mb-4">Courses</h3>
                            <div className="space-y-4">
                              <div className="p-4 bg-white rounded-lg border border-gray-200">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                  {studentsData.courses[selectedDomain as keyof typeof studentsData.courses]?.title}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {studentsData.courses[selectedDomain as keyof typeof studentsData.courses]?.subtitle}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </nav>
            </div>

            {/* Right Side - Auth */}
            <div className="flex items-center space-x-4">
              {/* Auth Section */}
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-orange-100 text-orange-600">
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{user.name}</p>
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onNavigate('dashboard')}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('courses')}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      My Courses
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center space-x-3">
                  <Button 
                    variant="ghost" 
                    className="hidden sm:flex text-gray-900 hover:text-orange-600 bg-white border border-gray-300 hover:bg-gray-50"
                    onClick={() => handleAuthClick('login')}
                  >
                    Login
                  </Button>
                  <Button 
                    className="bg-orange-600 hover:bg-orange-700 text-white font-medium"
                    onClick={() => handleAuthClick('signup')}
                  >
                    Sign Up
                  </Button>
                </div>
              )}
              
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        defaultTab={authModalTab}
      />
    </>
  );
}