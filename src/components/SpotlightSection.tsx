import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Camera, Play } from 'lucide-react';
import { Button } from './ui/button';

const newsArticles = [
  {
    id: 1,
    source: "CXOtoday.com",
    title: "Coding Ninjas' Unconventional Approach Upskills 1L+ Students, Yields 2.2x Salary Increase",
    logo: "CXO"
  },
  {
    id: 2,
    source: "Hindustan Times",
    title: "Sustainable development through upskilling: India's engineering renaissance",
    logo: "HT"
  },
  {
    id: 3,
    source: "The Hindu",
    title: "Women in tech earn 7% more than men on average but men snag the highest salaries",
    logo: "TH"
  },
  {
    id: 4,
    source: "The Economic Times",
    title: "Tech grads sign up for bootcamps to be more employable",
    logo: "ET"
  },
  {
    id: 5,
    source: "The Times of India",
    title: "Young professionals must embrace continuous upskilling in the age of AI",
    logo: "TOI"
  },
  {
    id: 6,
    source: "Moneycontrol",
    title: "Generative AI courses in hot demand as more Indians flock to upskilling platforms",
    logo: "MC"
  }
];

const NewsCard = ({ article, index }: { article: typeof newsArticles[0], index: number }) => {
  const getSourceColor = (source: string) => {
    const colors = [
      'bg-blue-600',
      'bg-green-600', 
      'bg-purple-600',
      'bg-red-600',
      'bg-indigo-600',
      'bg-orange-600'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className={`bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow animate-news-card-${index}`}>
      <div className="space-y-3">
        {/* Source Logo */}
        <div className={`w-8 h-8 rounded-lg ${getSourceColor(article.source)} flex items-center justify-center`}>
          <span className="text-white text-xs font-bold">
            {article.logo}
          </span>
        </div>
        
        {/* Source Name */}
        <h4 className="font-semibold text-gray-900 text-sm">
          {article.source}
        </h4>
        
        {/* Article Title */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {article.title}
        </p>
      </div>
    </div>
  );
};

export function SpotlightSection() {
  return (
    <section id="spotlight-section" className="py-20 relative" style={{ backgroundColor: '#FFF6F2' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Timeline Icon Badge - keep only the icon, no line */}
        <div 
          className="absolute w-5 h-5 bg-orange-600 rounded-md flex items-center justify-center z-20" 
          style={{ left: 'calc(2rem - 0.375rem)', top: '2rem' }}
        >
          <Camera className="w-3 h-3 text-white" />
        </div>
        
        {/* Content aligned to the right of icon */}
        <div className="ml-16 sm:ml-20 md:ml-24 lg:ml-28">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Coding Ninjas in spotlight
            </h2>
          </div>

          {/* Main Content Layout */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column - TEDx Card */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden animate-slide-in-left">
              <div className="relative">
                {/* Video Thumbnail */}
                <div className="aspect-video relative bg-gradient-to-br from-red-500 to-red-600">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1757876598533-749f56cd1c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxURUR4JTIwdGFsayUyMHNwZWFrZXIlMjBwcmVzZW50YXRpb24lMjBzdGFnZXxlbnwxfHx8fDE3NTk4NzQxMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="TEDx Talk by Ankush Singla"
                    className="w-full h-full object-cover opacity-80"
                  />
                  
                  {/* TEDx Logo */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-white px-3 py-1 rounded-md">
                      <span className="text-red-600 font-bold text-sm">TEDx</span>
                    </div>
                  </div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-black bg-opacity-70 rounded-full flex items-center justify-center hover:bg-opacity-80 transition-all cursor-pointer">
                      <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>
                
                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    Demand, Supply, Run! Ankush Singla | TEDxBVCOE
                  </h3>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-center space-x-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                  >
                    <Play className="w-4 h-4" fill="currentColor" />
                    <span>Play video</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - News Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {newsArticles.map((article, index) => (
                <NewsCard key={article.id} article={article} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}