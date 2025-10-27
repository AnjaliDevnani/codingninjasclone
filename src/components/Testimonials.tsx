import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Software Engineer at Google",
    company: "Google",
    content: "Coding Ninjas helped me crack my dream job at Google. The DSA course is exceptional and the mock interviews were incredibly helpful.",
    rating: 5,
    avatar: "PS"
  },
  {
    id: 2,
    name: "Rahul Gupta",
    role: "Full Stack Developer",
    company: "Microsoft",
    content: "The web development course is comprehensive and up-to-date. I built 5 projects and landed a job at Microsoft within 6 months.",
    rating: 5,
    avatar: "RG"
  },
  {
    id: 3,
    name: "Sneha Patel",
    role: "Data Scientist",
    company: "Amazon",
    content: "Amazing machine learning course! The practical approach and real-world projects helped me transition from a non-tech background to AI.",
    rating: 5,
    avatar: "SP"
  },
  {
    id: 4,
    name: "Arjun Singh",
    role: "Mobile App Developer",
    company: "Flipkart",
    content: "The mobile development course is fantastic. Great mentorship and project-based learning. Highly recommend for aspiring app developers.",
    rating: 5,
    avatar: "AS"
  },
  {
    id: 5,
    name: "Kavya Reddy",
    role: "Frontend Developer",
    company: "Zomato",
    content: "Excellent teaching methodology and great community support. The coding environment and practice problems are top-notch.",
    rating: 5,
    avatar: "KR"
  },
  {
    id: 6,
    name: "Vikash Kumar",
    role: "Backend Engineer",
    company: "PayTM",
    content: "Best platform for learning programming. The instructors are very knowledgeable and the course content is industry-relevant.",
    rating: 5,
    avatar: "VK"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our students who transformed their careers with Coding Ninjas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Quote Icon */}
                  <div className="flex items-center justify-between">
                    <Quote className="h-8 w-8 text-orange-200" />
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 leading-relaxed">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="" alt={testimonial.name} />
                      <AvatarFallback className="bg-orange-100 text-orange-600">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}
                      </div>
                      <div className="text-sm text-orange-600 font-medium">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-orange-50 rounded-2xl p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">95%</div>
              <div className="text-gray-700">Job Placement Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">₹12L</div>
              <div className="text-gray-700">Average Package</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-gray-700">Hiring Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-700">Mentor Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}