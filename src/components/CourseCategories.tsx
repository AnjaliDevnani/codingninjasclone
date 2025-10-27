import { Code, Database, Smartphone, Brain, Globe, Shield } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const categories = [
  {
    icon: Code,
    title: "Programming Fundamentals",
    description: "Learn core programming concepts with C++, Java, Python",
    courses: "45 courses",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Database,
    title: "Data Structures & Algorithms",
    description: "Master DSA concepts and problem-solving techniques",
    courses: "38 courses",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Full-stack development with modern frameworks",
    courses: "52 courses",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: Brain,
    title: "Machine Learning & AI",
    description: "Data science, ML algorithms, and deep learning",
    courses: "29 courses",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "iOS and Android app development",
    courses: "24 courses",
    color: "bg-pink-100 text-pink-600"
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Ethical hacking and security fundamentals",
    courses: "18 courses",
    color: "bg-red-100 text-red-600"
  }
];

export function CourseCategories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Course Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive range of programming courses designed to take you from beginner to expert level
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-orange-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${category.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {category.description}
                      </p>
                      <div className="text-sm text-orange-600 font-medium">
                        {category.courses}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}