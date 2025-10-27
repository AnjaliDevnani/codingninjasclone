import { useState, useMemo } from "react";
import { Search, Filter, Star, Clock, Users, BookOpen, ChevronDown } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";

const allCourses = [
  {
    id: "1",
    title: "Complete Data Structures & Algorithms",
    instructor: "Prateek Narang",
    rating: 4.8,
    students: "125K",
    duration: "40 hours",
    price: "₹2,999",
    originalPrice: "₹4,999",
    image: "https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzU5NDYzMjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Intermediate",
    category: "DSA",
    tags: ["algorithms", "data structures", "coding interview"],
    description: "Master data structures and algorithms with hands-on coding practice"
  },
  {
    id: "2",
    title: "Machine Learning & Data Science",
    instructor: "Ankush Singla",
    rating: 4.9,
    students: "89K",
    duration: "60 hours",
    price: "₹3,499",
    originalPrice: "₹5,999",
    image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NTk0NzI4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Advanced",
    category: "ML/AI",
    tags: ["machine learning", "python", "data science", "AI"],
    description: "Comprehensive machine learning course with Python and real projects"
  },
  {
    id: "3",
    title: "Full Stack Web Development",
    instructor: "Kannu Mittal",
    rating: 4.7,
    students: "156K",
    duration: "80 hours",
    price: "₹3,999",
    originalPrice: "₹6,999",
    image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTk0MDM5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Beginner",
    category: "Web Dev",
    tags: ["react", "nodejs", "javascript", "html", "css"],
    description: "Build modern web applications with React, Node.js, and MongoDB"
  },
  {
    id: "4",
    title: "Artificial Intelligence Fundamentals",
    instructor: "Sanket Singh",
    rating: 4.6,
    students: "67K",
    duration: "45 hours",
    price: "₹2,799",
    originalPrice: "₹4,499",
    image: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU5NDY3Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Intermediate",
    category: "AI",
    tags: ["artificial intelligence", "neural networks", "deep learning"],
    description: "Learn AI fundamentals including neural networks and deep learning"
  },
  {
    id: "5",
    title: "Mobile App Development with React Native",
    instructor: "Mayank Agarwal",
    rating: 4.5,
    students: "45K",
    duration: "35 hours",
    price: "₹2,499",
    originalPrice: "₹3,999",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTkzOTQ1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Intermediate",
    category: "Mobile",
    tags: ["react native", "mobile", "ios", "android"],
    description: "Build cross-platform mobile apps with React Native"
  },
  {
    id: "6",
    title: "System Design & Architecture",
    instructor: "Rishabh Jain",
    rating: 4.8,
    students: "92K",
    duration: "50 hours",
    price: "₹3,299",
    originalPrice: "₹5,499",
    image: "https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzU5NDYzMjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Advanced",
    category: "System Design",
    tags: ["system design", "scalability", "microservices", "architecture"],
    description: "Design scalable systems and learn software architecture patterns"
  },
  {
    id: "7",
    title: "Python Programming Bootcamp",
    instructor: "Nishant Chahar",
    rating: 4.4,
    students: "203K",
    duration: "25 hours",
    price: "₹1,999",
    originalPrice: "₹3,499",
    image: "https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzU5NDYzMjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Beginner",
    category: "Programming",
    tags: ["python", "programming", "basics", "beginner"],
    description: "Learn Python programming from scratch with practical projects"
  },
  {
    id: "8",
    title: "DevOps & Cloud Computing",
    instructor: "Abhinav Singh",
    rating: 4.6,
    students: "38K",
    duration: "55 hours",
    price: "₹3,799",
    originalPrice: "₹6,499",
    image: "https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzU5NDYzMjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Intermediate",
    category: "DevOps",
    tags: ["devops", "aws", "docker", "kubernetes", "cloud"],
    description: "Master DevOps tools and cloud technologies with AWS"
  }
];

const categories = ["All", "DSA", "Web Dev", "ML/AI", "AI", "Mobile", "System Design", "Programming", "DevOps"];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];
const sortOptions = ["Most Popular", "Highest Rated", "Newest", "Price: Low to High", "Price: High to Low"];

interface CoursesPageProps {
  onCourseSelect: (courseId: string) => void;
}

export function CoursesPage({ onCourseSelect }: CoursesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Most Popular");
  const [showFilters, setShowFilters] = useState(false);
  const { user } = useAuth();

  const filteredCourses = useMemo(() => {
    let filtered = allCourses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           course.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
      
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level);
      
      return matchesSearch && matchesCategory && matchesLevel;
    });

    // Sort courses
    switch (sortBy) {
      case "Highest Rated":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "Price: Low to High":
        filtered.sort((a, b) => parseInt(a.price.replace(/[₹,]/g, '')) - parseInt(b.price.replace(/[₹,]/g, '')));
        break;
      case "Price: High to Low":
        filtered.sort((a, b) => parseInt(b.price.replace(/[₹,]/g, '')) - parseInt(a.price.replace(/[₹,]/g, '')));
        break;
      case "Most Popular":
      default:
        filtered.sort((a, b) => parseInt(b.students.replace(/[K,]/g, '')) - parseInt(a.students.replace(/[K,]/g, '')));
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedLevels, sortBy]);

  const handleLevelChange = (level: string, checked: boolean) => {
    if (checked) {
      setSelectedLevels([...selectedLevels, level]);
    } else {
      setSelectedLevels(selectedLevels.filter(l => l !== level));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Courses</h1>
          <p className="text-xl text-gray-600">Discover our comprehensive range of programming courses</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search courses, instructors, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 text-lg"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:w-48">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="py-3">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="lg:w-48">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="py-3">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map(option => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:w-auto"
            >
              <Filter className="mr-2 h-4 w-4" />
              Filters
              <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </Button>
          </div>

          {/* Advanced Filters */}
          <Collapsible open={showFilters} onOpenChange={setShowFilters}>
            <CollapsibleContent className="pt-6 border-t mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Level</h4>
                  <div className="space-y-2">
                    {levels.filter(level => level !== "All").map(level => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox
                          id={level}
                          checked={selectedLevels.includes(level)}
                          onCheckedChange={(checked) => handleLevelChange(level, checked as boolean)}
                        />
                        <label htmlFor={level} className="text-sm font-medium">
                          {level}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
            {searchQuery && (
              <span> for "{searchQuery}"</span>
            )}
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
              <div className="relative" onClick={() => onCourseSelect(course.id)}>
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-gray-900">
                    {course.level}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-orange-600 text-white">
                    {course.category}
                  </Badge>
                </div>
                {user?.enrolledCourses.includes(course.id) && (
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-green-600 text-white">
                      Enrolled
                    </Badge>
                  </div>
                )}
              </div>
              
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      by {course.instructor}
                    </p>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                      {course.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{course.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">
                        {course.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        {course.originalPrice}
                      </span>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-orange-600 hover:bg-orange-700"
                    onClick={() => onCourseSelect(course.id)}
                  >
                    {user?.enrolledCourses.includes(course.id) ? 'Continue Learning' : 'View Details'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}