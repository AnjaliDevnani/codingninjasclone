import { Calendar, BookOpen, Trophy, Clock, Star, Play, BarChart3, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";

const enrolledCoursesData = {
  "1": {
    id: "1",
    title: "Complete Data Structures & Algorithms",
    instructor: "Prateek Narang",
    image: "https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzU5NDYzMjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "DSA",
    totalLessons: 83,
    completedLessons: 21,
    lastAccessed: "2 hours ago",
    nextLesson: "Binary Search Trees",
    estimatedTime: "3 hours remaining"
  },
  "3": {
    id: "3",
    title: "Full Stack Web Development",
    instructor: "Kannu Mittal",
    image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTk0MDM5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Web Dev",
    totalLessons: 120,
    completedLessons: 72,
    lastAccessed: "1 day ago",
    nextLesson: "React State Management",
    estimatedTime: "8 hours remaining"
  }
};

const achievements = [
  { title: "First Course Enrolled", description: "Started your learning journey", date: "2024-01-15", icon: BookOpen },
  { title: "50% Progress", description: "Completed 50% of DSA course", date: "2024-02-20", icon: Trophy },
  { title: "Problem Solver", description: "Solved 100 coding problems", date: "2024-03-01", icon: Star },
  { title: "Consistent Learner", description: "7-day learning streak", date: "2024-03-05", icon: TrendingUp }
];

const recentActivity = [
  { action: "Completed lesson", item: "Array Basics", course: "DSA Course", time: "2 hours ago" },
  { action: "Started lesson", item: "Binary Search Trees", course: "DSA Course", time: "2 hours ago" },
  { action: "Completed quiz", item: "React Fundamentals Quiz", course: "Web Dev Course", time: "1 day ago" },
  { action: "Downloaded resource", item: "DSA Cheat Sheet", course: "DSA Course", time: "2 days ago" }
];

interface StudentDashboardProps {
  onCourseSelect: (courseId: string) => void;
}

export function StudentDashboard({ onCourseSelect }: StudentDashboardProps) {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your dashboard</h2>
        </div>
      </div>
    );
  }

  const enrolledCourses = user.enrolledCourses.map(courseId => enrolledCoursesData[courseId as keyof typeof enrolledCoursesData]).filter(Boolean);
  const totalProgress = enrolledCourses.reduce((acc, course) => acc + (user.progress[course.id] || 0), 0) / enrolledCourses.length || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-xl text-gray-600">
            Continue your learning journey
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <BookOpen className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{enrolledCourses.length}</p>
                  <p className="text-gray-600">Enrolled Courses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(totalProgress)}%</p>
                  <p className="text-gray-600">Average Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{achievements.length}</p>
                  <p className="text-gray-600">Achievements</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">45h</p>
                  <p className="text-gray-600">Learning Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="courses" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex space-x-4">
                      <ImageWithFallback
                        src={course.image}
                        alt={course.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                            {course.title}
                          </h3>
                          <p className="text-gray-600 text-sm">by {course.instructor}</p>
                          <Badge className="bg-orange-100 text-orange-600 mt-1">
                            {course.category}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{user.progress[course.id] || 0}%</span>
                          </div>
                          <Progress value={user.progress[course.id] || 0} className="h-2" />
                          <div className="text-sm text-gray-600">
                            {course.completedLessons} of {course.totalLessons} lessons completed
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <p>Next: {course.nextLesson}</p>
                            <p>Last accessed: {course.lastAccessed}</p>
                          </div>
                          <Button 
                            onClick={() => onCourseSelect(course.id)}
                            className="bg-orange-600 hover:bg-orange-700"
                          >
                            <Play className="mr-2 h-4 w-4" />
                            Continue
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {enrolledCourses.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No enrolled courses yet</h3>
                  <p className="text-gray-600 mb-4">Start your learning journey by enrolling in a course</p>
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    Browse Courses
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-orange-100 rounded-lg">
                          <IconComponent className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {achievement.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2">
                            {achievement.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-4 pb-4 border-b last:border-b-0">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-gray-900">
                          <span className="font-medium">{activity.action}</span>: {activity.item}
                        </p>
                        <p className="text-sm text-gray-600">
                          {activity.course} • {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}