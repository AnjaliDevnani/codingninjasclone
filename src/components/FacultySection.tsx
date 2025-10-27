import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { User, ExternalLink } from 'lucide-react';

const facultyMembers = [
  {
    id: 1,
    name: "Ankush Singla",
    title: "Co-Founder & Instructor",
    image: "https://images.unsplash.com/photo-1719526408259-c8491e25541e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWxlJTIwaW5zdHJ1Y3RvciUyMHRlYWNoZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk4NzM3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    companies: ["Coding Ninjas", "Facebook", "Amazon"],
    description: "Teaches Basics of C++ with DSA, Data Science & Machine Learning, Competitive Programming",
    linkedIn: "https://linkedin.com/in/ankushsingla"
  },
  {
    id: 2,
    name: "Parikh Jain",
    title: "Instructor & Founding Member at Coding Ninjas",
    image: "https://images.unsplash.com/photo-1681164315430-6159b2361615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWxlJTIwc29mdHdhcmUlMjBlbmdpbmVlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTg3MzcxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    companies: ["Coding Ninjas", "Amazon"],
    description: "Teaches Basics of Python with DSA, Competitive Programming, Product Companies Interview Prep",
    linkedIn: "https://linkedin.com/in/parikhjain"
  },
  {
    id: 3,
    name: "Nidhi Agarwal",
    title: "Founding member & Product Manager at Coding Ninjas",
    image: "https://images.unsplash.com/photo-1736939666660-d4c776e0532c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmZW1hbGUlMjBwcm9kdWN0JTIwbWFuYWdlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTg3MzcxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    companies: ["IITD", "Coding Ninjas"],
    description: "Teaches Basics of C++ with DSA, Data Science & Machine Learning, Data Analytics Course",
    linkedIn: "https://linkedin.com/in/nidhiagarwal"
  }
];

const CompanyLogo = ({ company }: { company: string }) => {
  const getLogoColor = (company: string) => {
    switch (company.toLowerCase()) {
      case 'coding ninjas':
        return 'bg-orange-600';
      case 'facebook':
        return 'bg-blue-600';
      case 'amazon':
        return 'bg-gray-900';
      case 'iitd':
        return 'bg-indigo-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <div className={`w-8 h-8 rounded-full ${getLogoColor(company)} flex items-center justify-center text-white text-xs font-semibold`}>
      {company.charAt(0).toUpperCase()}
    </div>
  );
};

export function FacultySection() {
  return (
    <section id="faculty-section" className="bg-white py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Timeline Icon Badge - larger size, aligned with heading */}
        <div 
          className="absolute w-7 h-7 md:w-9 md:h-9 bg-orange-600 rounded-full flex items-center justify-center z-20 shadow-md" 
          style={{ left: 'calc(2rem - 1rem)', top: '2rem' }}
        >
          <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </div>
        
        {/* Content aligned to the right of icon */}
        <div className="ml-16 sm:ml-20 md:ml-24 lg:ml-28">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Faculty that brings out the best in you
            </h2>
          </div>

          {/* Faculty Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyMembers.map((faculty, index) => (
              <div 
                key={faculty.id} 
                className={`bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-4 animate-faculty-card-${index}`}
              >
                {/* Profile Image */}
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100">
                    <ImageWithFallback
                      src={faculty.image}
                      alt={faculty.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Name and Title */}
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faculty.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {faculty.title}
                  </p>
                </div>

                {/* Company Logos */}
                <div className="flex justify-center space-x-2">
                  {faculty.companies.map((company, idx) => (
                    <CompanyLogo key={idx} company={company} />
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-700 text-center leading-relaxed">
                  Teaches<br />
                  {faculty.description}
                </p>

                {/* LinkedIn Link */}
                <div className="text-center pt-2">
                  <a 
                    href={faculty.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm underline"
                  >
                    <span>LinkedIn profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}