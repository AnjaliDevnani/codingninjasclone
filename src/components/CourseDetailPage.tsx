import { useState } from "react";
import { Play, Clock, Users, Star, BookOpen, CheckCircle, Lock, ArrowLeft, Download, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";

const courseData = {
  "1": {
    id: "1",
    title: "Complete Data Structures & Algorithms",
    instructor: "Prateek Narang",
    rating: 4.8,
    reviews: 12540,
    students: "125K",
    duration: "40 hours",
    price: "₹2,999",
    originalPrice: "₹4,999",
    image: "https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzU5NDYzMjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    level: "Intermediate",
    category: "DSA",
    language: "English",
    description: "Master data structures and algorithms with comprehensive coverage of arrays, linked lists, trees, graphs, dynamic programming, and more. This course includes 200+ coding problems and real interview questions from top tech companies.",
    learningOutcomes: [
      "Master all fundamental data structures (Arrays, Linked Lists, Stacks, Queues, Trees, Graphs)",
      "Understand time and space complexity analysis",
      "Solve 200+ coding problems with step-by-step explanations",
      "Prepare for technical interviews at top companies",
      "Learn advanced algorithms like Dynamic Programming, Greedy, and Divide & Conquer"
    ],
    prerequisites: [
      "Basic programming knowledge in any language (C++, Java, Python preferred)",
      "Understanding of basic mathematical concepts",
      "Problem-solving mindset"
    ],
    curriculum: [
      {
        title: "Introduction to DSA",
        lessons: 8,
        duration: "2 hours",
        videos: [
          { title: "Course Introduction", duration: "10:30", isPreview: true },
          { title: "Time & Space Complexity", duration: "25:45", isPreview: false },
          { title: "Big O Notation", duration: "18:20", isPreview: false },
          { title: "Problem Solving Approach", duration: "22:15", isPreview: true },
        ]
      },
      {
        title: "Arrays & Strings",
        lessons: 15,
        duration: "6 hours",
        videos: [
          { title: "Array Basics", duration: "20:30", isPreview: false },
          { title: "Two Pointer Technique", duration: "35:45", isPreview: false },
          { title: "Sliding Window Problems", duration: "40:20", isPreview: false },
          { title: "String Manipulation", duration: "28:15", isPreview: false },
        ]
      },
      {
        title: "Linked Lists",
        lessons: 12,
        duration: "5 hours",
        videos: [
          { title: "Singly Linked List", duration: "30:30", isPreview: false },
          { title: "Doubly Linked List", duration: "25:45", isPreview: false },
          { title: "Linked List Problems", duration: "45:20", isPreview: false },
        ]
      },
      {
        title: "Stacks & Queues",
        lessons: 10,
        duration: "4 hours",
        videos: [
          { title: "Stack Implementation", duration: "20:30", isPreview: false },
          { title: "Queue Implementation", duration: "18:45", isPreview: false },
          { title: "Applications of Stacks", duration: "35:20", isPreview: false },
        ]
      },
      {
        title: "Trees & Binary Search Trees",
        lessons: 20,
        duration: "8 hours",
        videos: [
          { title: "Binary Tree Basics", duration: "25:30", isPreview: false },
          { title: "Tree Traversals", duration: "30:45", isPreview: false },
          { title: "BST Operations", duration: "40:20", isPreview: false },
        ]
      },
      {
        title: "Dynamic Programming",
        lessons: 18,
        duration: "10 hours",
        videos: [
          { title: "DP Introduction", duration: "35:30", isPreview: false },
          { title: "1D DP Problems", duration: "45:45", isPreview: false },
          { title: "2D DP Problems", duration: "50:20", isPreview: false },
        ]
      }
    ],
    instructor_info: {
      name: "Prateek Narang",
      avatar: "PN",
      bio: "Senior Software Engineer at Google with 8+ years of experience. Expert in competitive programming and has mentored 10,000+ students.",
      courses: 12,
      students: "500K+",
      rating: 4.9
    }
  }
};

interface CourseDetailPageProps {
  courseId: string;
  onBack: () => void;
}

export function CourseDetailPage({ courseId, onBack }: CourseDetailPageProps) {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const { user, isAuthenticated, enrollInCourse } = useAuth();
  
  const course = courseData[courseId as keyof typeof courseData];
  
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h2>
          <Button onClick={onBack} variant="outline" className="mr-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const isEnrolled = user?.enrolledCourses.includes(courseId) || false;
  const progress = user?.progress[courseId] || 0;

  const handleEnroll = () => {
    if (isAuthenticated) {
      enrollInCourse(courseId);
    } else {
      // Redirect to login
      alert("Please login to enroll in the course");
    }
  };

  const handleVideoSelect = (videoTitle: string) => {
    setSelectedVideo(videoTitle);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button onClick={onBack} variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Button>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <Badge className="bg-orange-600 text-white">{course.category}</Badge>
                  <Badge variant="outline">{course.level}</Badge>
                  <Badge variant="outline">{course.language}</Badge>
                </div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {course.title}
                </h1>
                
                <p className="text-xl text-gray-600 mb-6">
                  {course.description}
                </p>

                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{course.rating}</span>
                    <span>({course.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {isEnrolled && (
                  <div className="mt-6 p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Course Progress</span>
                      <span className="text-green-600">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}
              </div>
            </div>

            {/* Course Preview/Enrollment */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-0">
                  <div className="relative">
                    <ImageWithFallback
                      src={selectedVideo ? "https://images.unsplash.com/photo-1646579886135-068c73800308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGxlY3R1cmUlMjBvbmxpbmUlMjBjb3Vyc2V8ZW58MXx8fHwxNzU5NDk1NDI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" : course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Button size="lg" className="bg-white/90 text-gray-900 hover:bg-white">
                        <Play className="mr-2 h-5 w-5" />
                        {selectedVideo ? 'Playing' : 'Preview Course'}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">
                        {course.price}
                      </div>
                      <div className="text-lg text-gray-500 line-through">
                        {course.originalPrice}
                      </div>
                      <div className="text-green-600 font-medium">
                        40% off
                      </div>
                    </div>

                    {isEnrolled ? (
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        <Play className="mr-2 h-4 w-4" />
                        Continue Learning
                      </Button>
                    ) : (
                      <Button 
                        className="w-full bg-orange-600 hover:bg-orange-700"
                        onClick={handleEnroll}
                      >
                        Enroll Now
                      </Button>
                    )}

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Share2 className="mr-1 h-4 w-4" />
                        Share
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Download className="mr-1 h-4 w-4" />
                        Download
                      </Button>
                    </div>

                    <div className="text-sm text-gray-600 space-y-2">
                      <div>✓ Lifetime access</div>
                      <div>✓ 30-day money-back guarantee</div>
                      <div>✓ Certificate of completion</div>
                      <div>✓ Mobile and desktop access</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="curriculum" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="instructor">Instructor</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Curriculum</CardTitle>
                <p className="text-gray-600">
                  {course.curriculum.length} sections • {course.curriculum.reduce((acc, section) => acc + section.lessons, 0)} lessons • {course.duration} total
                </p>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {course.curriculum.map((section, index) => (
                    <AccordionItem key={index} value={`section-${index}`}>
                      <AccordionTrigger className="text-left">
                        <div className="flex items-center justify-between w-full mr-4">
                          <span className="font-medium">{section.title}</span>
                          <span className="text-sm text-gray-500">
                            {section.lessons} lessons • {section.duration}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-4">
                        <div className="space-y-3">
                          {section.videos.map((video, videoIndex) => (
                            <div key={videoIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                              <div className="flex items-center space-x-3">
                                {video.isPreview || isEnrolled ? (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="p-0 h-8 w-8"
                                    onClick={() => handleVideoSelect(video.title)}
                                  >
                                    <Play className="h-4 w-4" />
                                  </Button>
                                ) : (
                                  <Lock className="h-4 w-4 text-gray-400" />
                                )}
                                <div>
                                  <div className="font-medium text-sm">{video.title}</div>
                                  {video.isPreview && (
                                    <Badge variant="outline" className="text-xs">Preview</Badge>
                                  )}
                                </div>
                              </div>
                              <div className="text-sm text-gray-500">
                                {video.duration}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="instructor">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="" alt={course.instructor_info.name} />
                    <AvatarFallback className="bg-orange-100 text-orange-600 text-xl">
                      {course.instructor_info.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {course.instructor_info.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {course.instructor_info.bio}
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-orange-600">
                          {course.instructor_info.rating}
                        </div>
                        <div className="text-sm text-gray-600">Instructor Rating</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">
                          {course.instructor_info.students}
                        </div>
                        <div className="text-sm text-gray-600">Students</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">
                          {course.instructor_info.courses}
                        </div>
                        <div className="text-sm text-gray-600">Courses</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle>Student Reviews</CardTitle>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-2xl font-bold">{course.rating}</span>
                  </div>
                  <span className="text-gray-600">({course.reviews.toLocaleString()} reviews)</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sample reviews */}
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarFallback>JS</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-medium">John Smith</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700">
                          Excellent course! The explanations are clear and the coding problems really help solidify the concepts. Highly recommended for anyone preparing for technical interviews.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="faq">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  <AccordionItem value="faq-1">
                    <AccordionTrigger>What programming language is used in this course?</AccordionTrigger>
                    <AccordionContent>
                      The course primarily uses C++ for explanations and examples, but the concepts are applicable to any programming language. We also provide code examples in Java and Python.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="faq-2">
                    <AccordionTrigger>Do I get a certificate after completion?</AccordionTrigger>
                    <AccordionContent>
                      Yes, you will receive a certificate of completion after finishing all course modules and assignments.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="faq-3">
                    <AccordionTrigger>Is there a money-back guarantee?</AccordionTrigger>
                    <AccordionContent>
                      Yes, we offer a 30-day money-back guarantee. If you're not satisfied with the course, you can request a full refund within 30 days of purchase.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}